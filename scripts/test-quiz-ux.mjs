import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createRealtimeFixture } from './helpers/realtime-ux-fixture.mjs';
import fr from '../lib/i18n/dictionaries/fr.js';
import en from '../lib/i18n/dictionaries/en.js';
import { dismissCookieBanner } from './helpers/cookie-banner.mjs';

const baseUrl = process.env.SMOKE_FRONTEND_URL || 'http://127.0.0.1:3100';
const engineKey = 'the_quiz_v1';
const question = { id: 'q1', question: 'Fixture question one', options: ['Blue', 'Green', 'Red', 'Yellow'], correctAnswer: null };
const baseQuiz = {
  phase: 'question_live', current_question: question, question_duration_seconds: 600,
  question_ends_at: new Date(Date.now() + 600000).toISOString(),
  connected_count: 2, slot_count: 2, chat_enabled: true, leaderboard_enabled: true,
  participants: [{ participant_id: '1', display_name: 'Fixture Player' }],
  leaderboard: [], final_standings: [], answer_count: 0,
};
const browser = await chromium.launch({ headless: true, channel: process.env.SMOKE_BROWSER_CHANNEL || 'chrome' });
try {
  for (const locale of ['fr', 'en']) {
    for (const width of [1440, 390]) {
      console.log(`Checking quiz: ${locale}, ${width}`);
      const dictionary = locale === 'fr' ? fr : en;
      const fixture = await createRealtimeFixture(browser, {
        baseUrl, locale, role: 'participant', engineKey, state: { quiz: baseQuiz, config: {} },
        theme: (locale === 'fr') === (width === 1440) ? 'light' : 'dark',
        viewport: { width, height: 1000 },
      });
      try {
        const page = await fixture.context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(`${baseUrl}/${locale}/challenges/${engineKey}?sessionId=42`);
        await dismissCookieBanner(page);
        await page.getByRole('heading', { name: question.question, exact: true }).waitFor();
        assert.equal(await page.getByText(locale === 'fr' ? 'Question live' : 'Live question', { exact: true }).count(), 0);
        const quizText = dictionary.challengeQuiz;
        const answers = page.getByRole('radio');
        const submissions = () => fixture.receivedEvents.filter((event) => event.type === 'quiz.answer.submit');
        assert.deepEqual(await answers.evaluateAll((items) => items.map((item) => item.getAttribute('aria-checked'))), ['false', 'false', 'false', 'false']);
        // Un seul geste : plus de bouton « Valider ma réponse ».
        assert.equal(await page.locator('[class*="answerSubmitRow"]').count(), 0);
        await page.getByText(quizText.tapToAnswer, { exact: true }).waitFor();
        await page.locator('body').click({ position: { x: 2, y: 2 } });
        await page.keyboard.press('Enter');
        await page.waitForTimeout(150);
        assert.deepEqual(submissions(), []);

        // Les raccourcis 1-4 ne s'appliquent pas dans le chat.
        await page.getByRole('button', { name: dictionary.chatCard.title, exact: true }).click();
        const chat = page.getByPlaceholder(dictionary.chatCard.placeholder);
        await chat.press('1');
        assert.equal(await chat.inputValue(), '1');
        await chat.press('Enter');
        await page.waitForTimeout(150);
        assert.deepEqual(submissions(), []);
        assert.ok(fixture.receivedEvents.some((event) => event.type === 'chat.message' && event.payload.text === '1'));
        const chatMessage = fixture.receivedEvents.find((event) => event.type === 'chat.message');
        fixture.broadcast('chat.message', { ...chatMessage.payload, id: 'quiz-chat-confirmation' });
        await page.waitForFunction((placeholder) => Array.from(document.querySelectorAll('input')).some((input) => input.placeholder === placeholder && input.value === ''), dictionary.chatCard.placeholder);
        await page.getByRole('button', { name: dictionary.chatCard.closeAria, exact: true }).click();

        // La touche 3 envoie directement la réponse C, une seule fois.
        await page.locator('body').click({ position: { x: 2, y: 2 } });
        await page.keyboard.press('3');
        await page.waitForTimeout(150);
        assert.deepEqual(submissions().map((entry) => entry.payload.selected_option), [2]);
        assert.equal(await answers.nth(2).getAttribute('aria-checked'), 'true');
        await page.keyboard.press('2');
        await page.waitForTimeout(150);
        assert.equal(submissions().length, 1);
        await page.getByText(quizText.answerSending, { exact: true }).waitFor();
        fixture.broadcast('answer_submitted', { participant_id: 2, question_id: 'q1', accepted: true, answer_count: 1 });
        await page.waitForTimeout(150);
        assert.equal(await page.getByText(quizText.answerSentAndLocked, { exact: true }).count(), 0, 'Do not confirm another player');
        fixture.broadcastError('Answer rejected');
        await page.getByRole('alert').filter({ hasText: 'Answer rejected' }).first().waitFor();
        assert.equal(await answers.nth(2).getAttribute('aria-checked'), 'true', 'Keep rejected answer selection');
        await page.getByRole('button', { name: dictionary.chatCard.retry, exact: true }).click();
        await page.waitForTimeout(150);
        assert.equal(submissions().length, 2);
        fixture.broadcast('answer_submitted', { participant_id: 1, question_id: 'q1', accepted: true, answer_count: 2 });
        await page.getByText(quizText.answerSentAndLocked, { exact: true }).waitFor();
        await page.locator('[class*="answerRosterChipDone"]').filter({ hasText: 'Fixture Player' }).waitFor();

        // Question de la manche « notre entreprise » : badge dédié à la place du thème.
        const questionTwo = { ...question, id: 'q2', question: 'Fixture question two', round: 'company', category: null };
        fixture.broadcast('quiz.state', { quiz: { ...baseQuiz, current_question: questionTwo } });
        await page.getByRole('heading', { name: questionTwo.question, exact: true }).waitFor();
        await page.locator('[class*="companyBadge"]').filter({ hasText: quizText.companyRound }).waitFor();
        assert.equal(await page.locator('[role="radio"][aria-checked="true"]').count(), 0);

        // Révélation sans réponse : pas de bonne réponse inventée.
        fixture.broadcast('quiz.state', { quiz: {
          ...baseQuiz, phase: 'question_result', current_question: questionTwo,
          latest_question_result: { question_id: 'q2', question: questionTwo, correct_choice_index: null, answers: [] },
        } });
        await page.getByRole('heading', { name: questionTwo.question, exact: true }).waitFor();
        await page.getByText(quizText.noAnswerSubmitted, { exact: true }).waitFor();
        await page.getByText(quizText.noOneAnswered, { exact: true }).waitFor();
        assert.equal(await page.locator('[class*="answerRevealCorrect"]').count(), 0);

        // Révélation complète : bonne réponse en vert, la mienne en rouge, explication et réponses de chacun.
        fixture.broadcast('quiz.state', { quiz: {
          ...baseQuiz, phase: 'question_result', current_question: questionTwo,
          latest_question_result: {
            question_id: 'q2', question: questionTwo, correct_choice_index: 1, reason: 'timeout',
            explanation: 'Fixture explanation', next_at: new Date(Date.now() + 9000).toISOString(),
            answers: [
              { participant_id: '2', display_name: 'Sam', selected_option: 1, is_correct: true, response_time_ms: 4100, points: 1 },
              { participant_id: '1', display_name: 'Fixture Player', selected_option: 2, is_correct: false, response_time_ms: 2300, points: 0 },
            ],
          },
        } });
        await page.getByText(quizText.yourAnswerWasIncorrect, { exact: true }).waitFor();
        await page.locator('[class*="answerRevealCorrect"]').filter({ hasText: 'Green' }).waitFor();
        await page.locator('[class*="answerRevealWrong"]').filter({ hasText: 'Red' }).waitFor();
        await page.getByText('Fixture explanation', { exact: true }).waitFor();
        await page.locator('[class*="revealAnswerRowCorrect"]').filter({ hasText: 'Sam' }).filter({ hasText: '+1' }).waitFor();
        await page.getByText(quizText.revealTimeUp, { exact: true }).waitFor();
        await page.getByText(new RegExp(quizText.nextQuestionIn.replace('{seconds}', '\\d+'))).waitFor();
        assert.equal(await page.locator('[class*="leaderboardCard"]').count(), 0);
        await page.getByText(quizText.leaderboardPendingNoScoresReceivedYet, { exact: true }).first().waitFor();

        fixture.broadcast('quiz.state', { quiz: { ...baseQuiz, phase: 'final_score' } });
        await page.getByText(quizText.noScoresRecordedForThisQuiz, { exact: true }).first().waitFor();
        const metric = page.locator('[class*="metricCard"]').filter({ hasText: quizText.winningScore });
        assert.equal(await metric.locator('strong').textContent(), '-');
        fixture.broadcast('quiz.state', { quiz: { ...baseQuiz, phase: 'final_score', final_standings: null, leaderboard: null } });
        await page.getByText(quizText.leaderboardDataUnavailable, { exact: true }).first().waitFor();
        const rows = [
          { participant_id: '2', display_name: 'Sam', score: 3, rank: 1 },
          { participant_id: '1', display_name: 'Fixture Player', score: 2, rank: 2 },
          { participant_id: '3', display_name: 'Lina', score: 0, rank: 3 },
        ];
        fixture.broadcast('quiz.state', { quiz: {
          ...baseQuiz, phase: 'final_score', final_standings: rows, leaderboard: rows,
          final_stats: {
            fastest_answer: { participant_id: '2', display_name: 'Sam', response_time_ms: 1800, question_index: 0 },
            most_missed_question: { question_index: 1, question: 'Fixture question two', correct_count: 1, player_count: 3 },
            best_streak: { participant_id: '2', display_name: 'Sam', streak: 3 },
          },
        } });
        await page.locator('[class*="podium"]').filter({ hasText: 'Sam' }).first().waitFor();
        await page.getByText(quizText.fastestAnswer, { exact: true }).waitFor();
        await page.getByText(quizText.mostMissedQuestion, { exact: true }).waitFor();
        await page.getByText(quizText.bestStreak, { exact: true }).waitFor();
        assert.equal(await page.getByRole('button', { name: quizText.rematch, exact: true }).count(), 0, 'Only the host can start a rematch');
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Participant horizontal overflow');
        assert.equal(await page.getByText('Camille', { exact: true }).count(), 0);
        assert.equal(await page.getByRole('region', { name: dictionary.challengeQuiz.hostConsole.title }).count(), 0, 'Participants never get the host view');
        assert.deepEqual(errors, []);
      } finally {
        await fixture.close();
      }
    }
  }
  for (const locale of ['fr', 'en']) {
    for (const theme of ['light', 'dark']) {
      for (const width of [1440, 390]) {
        const fixture = await createRealtimeFixture(browser, {
          baseUrl, locale, role: 'manager', engineKey, theme,
          state: { quiz: baseQuiz, config: {} }, viewport: { width, height: 1000 },
        });
        try {
          const page = await fixture.context.newPage();
          const errors = [];
          page.on('pageerror', (error) => errors.push(error.message));
          await page.goto(`${baseUrl}/${locale}/challenges/${engineKey}?sessionId=42`);
          await dismissCookieBanner(page);
          const notice = page.getByRole('status').filter({ hasText: locale === 'fr' ? 'Seuls les participants peuvent répondre' : 'Only participants can answer' });
          await notice.waitFor();
          const contrast = await notice.evaluate((node) => {
            const luminance = (color) => {
              const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number).map((value) => {
                const n = value / 255;
                return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
              });
              return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
            };
            const style = getComputedStyle(node);
            const foreground = luminance(style.color);
            const background = luminance(style.backgroundColor);
            return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
          });
          assert.ok(contrast >= 4.5, `Facilitator notice contrast: ${contrast}`);
          assert.equal(await page.getByRole('radio').count(), 0, 'Facilitator must not get answer controls');
          assert.equal(await page.locator('[class*="answerSubmitRow"], [class*="answerSelectedBadge"], [class*="questionPromptState"]').count(), 0);
          const options = page.getByRole('group', { name: locale === 'fr' ? 'Réponses possibles' : 'Possible answers', exact: true });
          assert.equal(await options.locator('[class*="answerReadOnly"]').count(), 4);
          await options.getByText('Green', { exact: true }).click();
          await page.keyboard.press('2');
          await page.keyboard.press('Enter');
          assert.equal(fixture.receivedEvents.filter((event) => event.type === 'quiz.answer.submit').length, 0);
          const quizText = (locale === 'fr' ? fr : en).challengeQuiz;

          // Vue animateur : répartition en direct, bonne réponse et explication cachées par défaut.
          const hostText = quizText.hostConsole;
          const hostPanel = page.getByRole('region', { name: hostText.title, exact: true });
          await hostPanel.waitFor();
          await hostPanel.getByText(hostText.noAnswerYet, { exact: true }).waitFor();
          fixture.broadcast('quiz.state', { quiz: {
            ...baseQuiz,
            participants: [...baseQuiz.participants, { participant_id: '2', display_name: 'Camille' }],
            live_answers_by_participant: { 1: { selected_option: 1, response_time_ms: 2100 } },
            answered_participant_ids: ['1'],
            host_answer_key: { question_id: 'q1', correct_choice_index: 1, explanation: 'Fixture explanation to read aloud.' },
          } });
          const answeredLabel = hostText.answeredOf.one.replace('{answered}', '1').replace('{total}', '2');
          await hostPanel.getByText(answeredLabel, { exact: true }).waitFor();
          await hostPanel.getByText('Fixture Player', { exact: true }).waitFor();
          assert.equal(await hostPanel.getByText('Fixture explanation to read aloud.').count(), 0, 'Answer hidden until the host shows it');
          await hostPanel.getByRole('button', { name: hostText.showAnswer, exact: true }).click();
          await hostPanel.getByText('Fixture explanation to read aloud.', { exact: true }).waitFor();
          await hostPanel.getByText(hostText.readAloud, { exact: true }).waitFor();
          assert.equal(await page.evaluate(() => localStorage.getItem('tb-quiz-host-answer')), '1');
          await page.screenshot({ path: `/tmp/claude-0/s/930701690114/scratchpad/shots/host-${locale}-${theme}-${width}.png`, fullPage: true }).catch(() => {});
          await hostPanel.getByRole('button', { name: hostText.hide, exact: true }).click();
          assert.equal(await hostPanel.getByText('Fixture explanation to read aloud.').count(), 0);
          await hostPanel.getByRole('button', { name: hostText.show, exact: true }).click();
          await hostPanel.getByRole('button', { name: hostText.hideAnswer, exact: true }).click();
          assert.equal(await hostPanel.getByText('Fixture explanation to read aloud.').count(), 0);

          await page.getByRole('button', { name: quizText.hostRevealNow, exact: true }).click();
          assert.equal(fixture.receivedEvents.filter((event) => event.type === 'quiz.question.skip').length, 1);
          const text = await page.locator('body').innerText();
          for (const label of [quizText.tapToAnswer, quizText.answerSentAndLocked, quizText.answerSending]) assert.ok(!text.includes(label), label);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Facilitator horizontal overflow');
          fixture.broadcast('quiz.state', { quiz: {
            ...baseQuiz, phase: 'question_result',
            latest_question_result: { question_id: 'q1', question, correct_choice_index: 0, answers: [] },
          } });
          await page.getByRole('button', { name: quizText.hostNext, exact: true }).click();
          assert.equal(fixture.receivedEvents.filter((event) => event.type === 'quiz.question.skip').length, 2);
          const row = { participant_id: '1', display_name: 'Fixture Player', score: 1, rank: 1 };
          fixture.broadcast('quiz.state', { quiz: { ...baseQuiz, phase: 'final_score', final_standings: [row], leaderboard: [row] } });
          await page.getByRole('button', { name: quizText.rematch, exact: true }).click();
          assert.equal(fixture.receivedEvents.filter((event) => event.type === 'quiz.session.rematch').length, 1);
          await page.getByRole('button', { name: quizText.rematchPending, exact: true }).waitFor();
          assert.deepEqual(errors, []);
        } finally {
          await fixture.close();
        }
      }
    }
  }
  // Lobby with a single connected participant: the facilitator cannot start and sees why, in their language.
  for (const locale of ['fr', 'en']) {
    const dictionary = locale === 'fr' ? fr : en;
    const fixture = await createRealtimeFixture(browser, {
      baseUrl, locale, role: 'manager', engineKey,
      state: { quiz: { ...baseQuiz, phase: 'lobby', current_question: null, connected_count: 1 }, config: {} },
    });
    try {
      const page = await fixture.context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(`${baseUrl}/${locale}/challenges/${engineKey}?sessionId=42`);
      await dismissCookieBanner(page);
      await page.getByText(dictionary.challengeCommon.notEnoughParticipants, { exact: true }).waitFor();
      const otherLocale = (locale === 'fr' ? en : fr).challengeCommon.notEnoughParticipants;
      assert.equal(await page.getByText(otherLocale).count(), 0, `${locale}: start notice in the wrong language`);
      assert.deepEqual(errors, []);
    } finally {
      await fixture.close();
    }
  }
  console.log('TEST_QUIZ_UX_OK');
} finally {
  await browser.close();
}
