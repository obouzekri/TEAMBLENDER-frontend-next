'use client';

import { useEffect, useState } from 'react';
import styles from './TheQuiz.module.css';
import ChallengeDebriefHeading from '../ChallengeDebriefHeading';
import ScoreBars from '../ScoreBars';
import { getQuizOptions, getQuizRankingStatus, normalizeQuizAnswerIndex } from '@/lib/challenges/quiz-utils';
import { buildHostDistribution, hostAnswerKeyFor } from '@/lib/challenges/quizHostConsole.mjs';
import { translate } from '@/lib/i18n';
import { formatNumber } from '@/lib/i18n/format';

const ANSWER_KEYS = ['A', 'B', 'C', 'D'];

function normalizeQuestion(source, locale) {
  const options = getQuizOptions(source);
  return {
    id: source?.id || 'question',
    title: String(source?.question || source?.text || translate(locale, 'challengeQuiz.questionPending')),
    options: options.map((value, index) => ({ index, label: String(value || '') })).slice(0, 4),
    isCompanyRound: source?.round === 'company',
    category: source?.round === 'company'
      ? translate(locale, 'challengeQuiz.companyRound')
      : String(source?.category || translate(locale, 'challengeQuiz.generalKnowledge')),
    correctAnswer: normalizeQuizAnswerIndex(source?.correctAnswer, options.length),
  };
}

function formatSeconds(locale, millis) {
  const value = Number(millis || 0);
  if (!Number.isFinite(value) || value <= 0) return '';
  return translate(locale, 'challengeQuiz.answerTime', {
    seconds: formatNumber(Math.round(value / 100) / 10, locale, { maximumFractionDigits: 1 }),
  });
}

function formatPoints(locale, score) {
  const count = Number(score || 0);
  return translate(locale, 'challengeQuiz.points', { count });
}

function getRankMedal(rank) {
  if (rank === 1) return '🥇';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return null;
}

function QuizRankingNotice({ locale, status }) {
  const messages = {
    pending: translate(locale, 'challengeQuiz.leaderboardPendingNoScoresReceivedYet'),
    empty: translate(locale, 'challengeQuiz.noScoresRecordedForThisQuiz'),
    unavailable: translate(locale, 'challengeQuiz.leaderboardDataUnavailable'),
  };
  return <p className={styles.helperText} role="status">{messages[status]}</p>;
}

function renderLeaderboardRows({ locale, rows, rankMovementByParticipantId = {}, showMedals = true, myParticipantId = '' }) {
  return rows.map((entry, index) => {
    const movement = String(rankMovementByParticipantId[String(entry.participant_id)] || 'same');
    const medal = showMedals ? getRankMedal(Number(entry.rank)) : null;
    const isMe = myParticipantId && String(entry.participant_id) === String(myParticipantId);
    return (
      <article
        key={entry.participant_id}
        className={`${styles.leaderboardCard}${index < 3 ? ` ${styles.leaderboardCardTop}` : ''}${movement === 'up' ? ` ${styles.rankUp}` : ''}${movement === 'down' ? ` ${styles.rankDown}` : ''}${isMe ? ` ${styles.leaderboardCardMe}` : ''}`}
      >
        <div className={styles.leaderboardIdentity}>
          <span className={styles.rankPill}>{medal || `#${entry.rank}`}</span>
          <span className={styles.leaderboardLine}>{entry.display_name}</span>
        </div>
        <span className={styles.leaderboardScore}>{formatPoints(locale, entry.score)}</span>
      </article>
    );
  });
}

// Liste des prénoms avec ✓ quand la personne a répondu (jamais sa réponse).
export function QuizAnswerRoster({ locale, participants = [], answeredIds = [], myParticipantId = '' }) {
  const answered = new Set((answeredIds || []).map(String));
  const people = (participants || []).filter((item) => item?.participant_id);
  if (people.length === 0) return null;
  return (
    <div className={styles.answerRoster}>
      <p className={styles.answerRosterTitle}>
        {translate(locale, 'challengeQuiz.answeredCount', { answered: answered.size, total: people.length, count: answered.size })}
      </p>
      <ul className={styles.answerRosterList} aria-label={translate(locale, 'challengeQuiz.rosterTitle')}>
        {people.map((person) => {
          const id = String(person.participant_id);
          const done = answered.has(id);
          return (
            <li
              key={id}
              className={`${styles.answerRosterChip} ${done ? styles.answerRosterChipDone : ''} ${id === String(myParticipantId) ? styles.answerRosterChipMe : ''}`}
            >
              <span aria-hidden="true">{done ? '✓' : '…'}</span>
              <span>{person.display_name}</span>
              <span className={styles.srOnly}>{translate(locale, done ? 'challengeQuiz.rosterAnswered' : 'challengeQuiz.rosterThinking')}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function QuizQuestionScreen({
  locale,
  isFacilitator = false,
  quiz,
  selectedAnswerIndex,
  onAnswer,
  isAnswerLocked,
  isAnswerPending = false,
  isConnected = true,
  myParticipantId = '',
  onHostReveal = null,
}) {
  const question = normalizeQuestion(quiz?.current_question, locale);
  const optionCount = question.options.length;
  const selectedIndex = normalizeQuizAnswerIndex(selectedAnswerIndex, optionCount);
  const total = Number(quiz?.question_count || 0);
  const current = Number(quiz?.question_index || 0) + 1;

  // Les flèches déplacent le focus ; Entrée, Espace ou un toucher envoient la réponse.
  function onAnswerKeyDown(event, answerIndex) {
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const buttons = event.currentTarget.parentElement?.querySelectorAll('button[role="radio"]') || [];
    const next = buttons[(answerIndex + step + optionCount) % Math.max(optionCount, 1)];
    next?.focus();
  }

  const promptText = isAnswerPending
    ? translate(locale, 'challengeQuiz.answerSending')
    : isAnswerLocked
      ? translate(locale, 'challengeQuiz.answerSentAndLocked')
      : !isConnected
        ? translate(locale, 'challengeQuiz.connectionUnavailableWaitingToReconnect')
        : translate(locale, 'challengeQuiz.tapToAnswer');

  return (
    <section className={styles.screenCard}>
      <div className={styles.questionMetaRow}>
        {total > 0 ? <span className={styles.questionProgress}>{translate(locale, 'challengeQuiz.questionProgress', { current, total })}</span> : null}
        <span className={`${styles.phaseBadge} ${question.isCompanyRound ? styles.companyBadge : ''}`} dir="auto">{question.category}</span>
      </div>
      <h2 className={`${styles.screenTitle} ${styles.questionTitle}`} dir="auto">{question.title}</h2>

      {isFacilitator ? (
        <p className={styles.facilitatorNotice} role="status">
          {translate(locale, 'challengeQuiz.onlyParticipantsCanAnswer')}
        </p>
      ) : (
        <p className={styles.questionPromptState} aria-live="polite">{promptText}</p>
      )}

      <div className={styles.answerGrid} role={isFacilitator ? 'group' : 'radiogroup'} aria-label={translate(locale, 'challengeQuiz.possibleAnswers')}>
        {question.options.map((choice) => {
          if (isFacilitator) {
            return (
              <div key={`${question.id}-${choice.index}`} className={`${styles.answerButton} ${styles.answerReadOnly}`}>
                <span className={styles.answerKey}>{ANSWER_KEYS[choice.index]}</span>
                <span>{choice.label}</span>
              </div>
            );
          }
          const active = selectedIndex === choice.index;
          return (
            <button
              key={`${question.id}-${choice.index}`}
              type="button"
              className={`${styles.answerButton} ${active ? styles.answerButtonActive : ''} ${isAnswerLocked && !active ? styles.answerButtonDimmed : ''}`}
              onClick={() => onAnswer(choice.index)}
              onKeyDown={(event) => onAnswerKeyDown(event, choice.index)}
              disabled={(isAnswerLocked && !active) || !isConnected}
              aria-disabled={isAnswerLocked}
              role="radio"
              aria-checked={active}
              aria-label={`${translate(locale, 'challengeQuiz.answer')} ${ANSWER_KEYS[choice.index]} ${choice.label}`}
            >
              <span className={styles.answerKey}>{ANSWER_KEYS[choice.index]}</span>
              <span dir="auto">{choice.label}</span>
            </button>
          );
        })}
      </div>

      <QuizAnswerRoster
        locale={locale}
        participants={quiz?.participants}
        answeredIds={quiz?.answered_participant_ids}
        myParticipantId={myParticipantId}
      />

      {onHostReveal ? (
        <div className={styles.hostActionRow}>
          <button type="button" className={styles.secondaryButton} onClick={onHostReveal}>
            {translate(locale, 'challengeQuiz.hostRevealNow')}
          </button>
        </div>
      ) : null}
    </section>
  );
}

const HOST_PANEL_STORAGE_KEY = 'tb-quiz-host-panel';
const HOST_ANSWER_STORAGE_KEY = 'tb-quiz-host-answer';

// Préférence de l'animateur gardée d'une question et d'une session à l'autre.
function useStoredFlag(key, initial) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored === '1' || stored === '0') setValue(stored === '1');
    } catch {
      // Stockage indisponible : on garde la valeur par défaut.
    }
  }, [key]);
  function update(next) {
    setValue(next);
    try {
      window.localStorage.setItem(key, next ? '1' : '0');
    } catch {
      // Stockage indisponible : la préférence vaut pour cette page seulement.
    }
  }
  return [value, update];
}

// Vue de l'animateur pendant une question : réponses en direct et fiche à lire à voix haute.
// Le serveur ne l'envoie qu'à l'animateur ; la bonne réponse reste cachée tant qu'il ne l'affiche pas
// (utile quand il partage son écran).
export function QuizHostConsole({ locale, quiz }) {
  const [panelOpen, setPanelOpen] = useStoredFlag(HOST_PANEL_STORAGE_KEY, true);
  const [answerShown, setAnswerShown] = useStoredFlag(HOST_ANSWER_STORAGE_KEY, false);
  const question = normalizeQuestion(quiz?.current_question, locale);
  const distribution = buildHostDistribution({
    liveAnswers: quiz?.live_answers_by_participant,
    participants: quiz?.participants,
    optionCount: question.options.length,
  });
  const answerKey = hostAnswerKeyFor(quiz);
  const correctIndex = answerShown ? answerKey?.correctChoiceIndex ?? null : null;
  const correctOption = answerKey && question.options[answerKey.correctChoiceIndex];
  const panelId = `quiz-host-console-${question.id}`;

  return (
    <section className={styles.hostConsole} aria-labelledby={`${panelId}-title`}>
      <div className={styles.hostConsoleHeader}>
        <div>
          <h3 id={`${panelId}-title`} className={styles.hostConsoleTitle}>{translate(locale, 'challengeQuiz.hostConsole.title')}</h3>
          <p className={styles.hostConsoleNote}>{translate(locale, 'challengeQuiz.hostConsole.privacyNote')}</p>
        </div>
        <button
          type="button"
          className={styles.secondaryButton}
          aria-expanded={panelOpen}
          aria-controls={panelId}
          onClick={() => setPanelOpen(!panelOpen)}
        >
          {translate(locale, panelOpen ? 'challengeQuiz.hostConsole.hide' : 'challengeQuiz.hostConsole.show')}
        </button>
      </div>

      {panelOpen ? (
        <div id={panelId} className={styles.hostConsoleBody}>
          <div className={styles.hostConsoleSectionHead}>
            <h4>{translate(locale, 'challengeQuiz.hostConsole.liveAnswers')}</h4>
            <span aria-live="polite">
              {translate(locale, 'challengeQuiz.hostConsole.answeredOf', {
                answered: formatNumber(distribution.answered, locale),
                total: formatNumber(distribution.total, locale),
                count: distribution.answered,
              })}
            </span>
          </div>
          <ul className={styles.hostDistribution}>
            {distribution.options.map((option) => {
              const label = question.options[option.index]?.label || '';
              const isCorrect = correctIndex === option.index;
              return (
                <li key={option.index} className={`${styles.hostDistributionRow} ${isCorrect ? styles.hostDistributionRowCorrect : ''}`}>
                  <span className={styles.answerKey}>{isCorrect ? '✓' : ANSWER_KEYS[option.index]}</span>
                  <span className={styles.hostDistributionLabel} dir="auto">
                    {label}
                    {isCorrect ? <span className={styles.hostCorrectTag}>{translate(locale, 'challengeQuiz.hostConsole.correctAnswer')}</span> : null}
                  </span>
                  <span className={styles.hostDistributionCount}>
                    {translate(locale, 'challengeQuiz.hostConsole.share', {
                      value: formatNumber(option.count, locale),
                      percent: formatNumber(option.percent, locale),
                    })}
                  </span>
                  <span className={styles.hostDistributionBar} aria-hidden="true">
                    <span style={{ width: `${option.percent}%` }} />
                  </span>
                  {option.names.length > 0 ? (
                    <span className={styles.hostDistributionNames}>{option.names.join(', ')}</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {distribution.answered === 0 ? (
            <p className={styles.helperText}>{translate(locale, 'challengeQuiz.hostConsole.noAnswerYet')}</p>
          ) : null}

          <div className={styles.hostAnswerKey}>
            {answerShown ? (
              answerKey ? (
                <>
                  <p className={styles.hostAnswerLine}>
                    <strong>{translate(locale, 'challengeQuiz.hostConsole.correctAnswer')}</strong>{' '}
                    <span dir="auto">{correctOption ? `${ANSWER_KEYS[correctOption.index]}. ${correctOption.label}` : '–'}</span>
                  </p>
                  <p className={styles.highlightKicker}>{translate(locale, 'challengeQuiz.hostConsole.readAloud')}</p>
                  <p className={styles.hostExplanation} dir="auto">
                    {answerKey.explanation || translate(locale, 'challengeQuiz.hostConsole.noExplanation')}
                  </p>
                </>
              ) : (
                <p className={styles.helperText}>{translate(locale, 'challengeQuiz.hostConsole.answerKeyPending')}</p>
              )
            ) : (
              <p className={styles.helperText}>{translate(locale, 'challengeQuiz.hostConsole.answerHidden')}</p>
            )}
            <button type="button" className={styles.secondaryButton} aria-pressed={answerShown} onClick={() => setAnswerShown(!answerShown)}>
              {translate(locale, answerShown ? 'challengeQuiz.hostConsole.hideAnswer' : 'challengeQuiz.hostConsole.showAnswer')}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

// Classement compact, toujours visible ; replié sur la ligne du joueur pendant une question.
export function QuizCompactRanking({ locale, quiz, myParticipantId = '', collapsed = false, rankMovementByParticipantId = {} }) {
  const rows = Array.isArray(quiz?.leaderboard) ? quiz.leaderboard : [];
  const status = quiz?.leaderboard_status || getQuizRankingStatus(quiz?.leaderboard, quiz?.phase);
  const me = rows.find((entry) => String(entry.participant_id) === String(myParticipantId));

  if (collapsed) {
    return (
      <section className={`${styles.rankingCardWrap} ${styles.rankingCardCollapsed}`}>
        <span className={styles.rankingCardTitle}>{translate(locale, 'challengeQuiz.leaderboard')}</span>
        <span className={styles.rankingMeta}>
          {me
            ? `${translate(locale, 'challengeQuiz.myRank', { rank: me.rank })} · ${formatPoints(locale, me.score)}`
            : rows[0] ? `${getRankMedal(1)} ${rows[0].display_name} · ${formatPoints(locale, rows[0].score)}` : translate(locale, 'challengeQuiz.liveUpdate')}
        </span>
      </section>
    );
  }

  return (
    <section className={styles.rankingCardWrap}>
      <div className={styles.rankingCardHeader}>
        <h3 className={`${styles.rankingCardTitle} challenge-section-title`}>{translate(locale, 'challengeQuiz.leaderboard')}</h3>
        <span className={styles.rankingMeta}>{translate(locale, 'challengeQuiz.liveUpdate')}</span>
      </div>
      <div className={styles.leaderboardList}>
        {status === 'ready'
          ? renderLeaderboardRows({ locale, rows: rows.slice(0, 5), rankMovementByParticipantId, myParticipantId })
          : <QuizRankingNotice locale={locale} status={status} />}
        {status === 'ready' && me && Number(me.rank) > 5
          ? renderLeaderboardRows({ locale, rows: [me], myParticipantId })
          : null}
      </div>
    </section>
  );
}

export function QuizQuestionResultScreen({
  locale,
  quiz,
  myParticipantId = '',
  mySelectedAnswerIndex = null,
  isFacilitator = false,
  nextInSeconds = null,
  isLastQuestion = false,
  onHostNext = null,
}) {
  const result = quiz?.latest_question_result || {};
  const question = normalizeQuestion(result.question || quiz?.current_question, locale);
  const optionCount = question.options.length;
  const answerIndex = normalizeQuizAnswerIndex(result.correct_choice_index, optionCount) ?? question.correctAnswer;
  const answers = Array.isArray(result.answers) ? result.answers : [];
  const myServerAnswer = answers.find((entry) => String(entry.participant_id) === String(myParticipantId));
  const myAnswerIndex = normalizeQuizAnswerIndex(myServerAnswer?.selected_option ?? mySelectedAnswerIndex, optionCount);
  const hasMyAnswer = myAnswerIndex !== null;
  const myAnswerIsCorrect = hasMyAnswer && answerIndex !== null && myAnswerIndex === answerIndex;
  const myAnswerBadgeClass = !hasMyAnswer || answerIndex === null
    ? styles.myAnswerBadgeNone
    : myAnswerIsCorrect ? styles.myAnswerBadgeCorrect : styles.myAnswerBadgeIncorrect;
  const myAnswerBadgeLabel = !hasMyAnswer
    ? translate(locale, 'challengeQuiz.noAnswerSubmitted')
    : answerIndex === null
      ? translate(locale, 'challengeQuiz.yourAnswerWasSubmittedResultUnavailable')
      : myAnswerIsCorrect
        ? translate(locale, 'challengeQuiz.yourAnswerWasCorrect')
        : translate(locale, 'challengeQuiz.yourAnswerWasIncorrect');
  const explanationText = typeof result.explanation === 'string' ? result.explanation.trim() : '';
  const reasonKey = result.reason === 'all_answered' ? 'challengeQuiz.revealAllAnswered'
    : result.reason === 'skipped' ? 'challengeQuiz.revealSkipped'
      : result.reason === 'timeout' ? 'challengeQuiz.revealTimeUp' : '';

  return (
    <section className={styles.screenCard}>
      <div className={styles.questionMetaRow}>
        {reasonKey ? <span className={styles.questionProgress}>{translate(locale, reasonKey)}</span> : null}
        <span className={`${styles.phaseBadge} ${question.isCompanyRound ? styles.companyBadge : ''}`} dir="auto">{question.category}</span>
      </div>
      <h2 className={`${styles.screenTitle} ${styles.questionTitle}`} dir="auto">{question.title}</h2>

      {!isFacilitator ? (
        <p className={`${styles.myAnswerBadge} ${myAnswerBadgeClass}`} role="status">{myAnswerBadgeLabel}</p>
      ) : null}

      <div className={styles.answerGrid} role="list" aria-label={translate(locale, 'challengeQuiz.possibleAnswers')}>
        {question.options.map((choice) => {
          const isCorrect = answerIndex === choice.index;
          const isMine = myAnswerIndex === choice.index;
          const pickedBy = answers.filter((entry) => Number(entry.selected_option) === choice.index).length;
          return (
            <div
              key={`${question.id}-${choice.index}`}
              role="listitem"
              className={`${styles.answerButton} ${styles.answerReveal} ${isCorrect ? styles.answerRevealCorrect : ''} ${isMine && !isCorrect ? styles.answerRevealWrong : ''} ${!isCorrect && !isMine ? styles.answerRevealMuted : ''}`}
            >
              <span className={styles.answerKey}>{isCorrect ? '✓' : ANSWER_KEYS[choice.index]}</span>
              <span className={styles.answerRevealText}>
                {choice.label}
                {isCorrect ? <span className={styles.srOnly}>{` — ${translate(locale, 'challengeQuiz.correctAnswer')}`}</span> : null}
                {isMine ? <span className={styles.answerRevealMine}>{translate(locale, 'challengeQuiz.yourChoice')}</span> : null}
              </span>
              {pickedBy > 0 ? <span className={styles.answerRevealCount}>{pickedBy}</span> : null}
            </div>
          );
        })}
      </div>

      {explanationText ? (
        <div className={styles.highlightPanel}>
          <p className={styles.highlightKicker}>{translate(locale, 'challengeQuiz.didYouKnow')}</p>
          <p className={styles.highlightExplanation} dir="auto">{explanationText}</p>
        </div>
      ) : null}

      <div className={styles.revealAnswers}>
        <h3 className={styles.revealAnswersTitle}>{translate(locale, 'challengeQuiz.whoAnsweredWhat')}</h3>
        {answers.length > 0 ? (
          <ul className={styles.revealAnswersList}>
            {answers.map((entry) => {
              const choice = normalizeQuizAnswerIndex(entry.selected_option, optionCount);
              return (
                <li key={entry.participant_id} className={`${styles.revealAnswerRow} ${entry.is_correct ? styles.revealAnswerRowCorrect : ''}`}>
                  <span className={styles.revealAnswerName}>{entry.display_name}</span>
                  <span className={styles.revealAnswerChoice}>{choice !== null ? ANSWER_KEYS[choice] : '–'}</span>
                  <span className={styles.revealAnswerTime}>{formatSeconds(locale, entry.response_time_ms)}</span>
                  <span className={styles.revealAnswerPoints} dir="ltr">{entry.is_correct ? translate(locale, 'challengeQuiz.pointsGained', { count: entry.points || 1 }) : ''}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={styles.helperText}>{translate(locale, 'challengeQuiz.noOneAnswered')}</p>
        )}
      </div>

      <div className={styles.hostActionRow}>
        {Number.isFinite(nextInSeconds) && nextInSeconds >= 0 ? (
          <span className={styles.nextCountdown} aria-live="off">
            {translate(locale, isLastQuestion ? 'challengeQuiz.resultsIn' : 'challengeQuiz.nextQuestionIn', { seconds: nextInSeconds })}
          </span>
        ) : null}
        {onHostNext ? (
          <button type="button" className={styles.primaryButton} onClick={onHostNext}>
            {translate(locale, 'challengeQuiz.hostNext')}
          </button>
        ) : null}
      </div>
    </section>
  );
}

function QuizPodium({ locale, standings }) {
  const top = standings.slice(0, 3);
  if (top.length === 0) return null;
  // Ordre visuel classique : 2e, 1er, 3e.
  const ordered = [top[1], top[0], top[2]].filter(Boolean);
  return (
    <div className={styles.podium} aria-label={translate(locale, 'challengeQuiz.podium')}>
      {ordered.map((entry) => (
        <div key={entry.participant_id} className={`${styles.podiumStep} ${styles[`podiumStep${entry.rank}`] || ''}`}>
          <span className={styles.podiumMedal} aria-hidden="true">{getRankMedal(Number(entry.rank))}</span>
          <strong className={styles.podiumName}>{entry.display_name}</strong>
          <span className={styles.podiumScore}>{formatPoints(locale, entry.score)}</span>
          <span className={styles.podiumBlock}>{entry.rank}</span>
        </div>
      ))}
    </div>
  );
}

function QuizFunStats({ locale, stats }) {
  if (!stats) return null;
  const cards = [];
  if (stats.fastest_answer) {
    cards.push({
      key: 'fastest',
      icon: '⚡',
      title: translate(locale, 'challengeQuiz.fastestAnswer'),
      detail: translate(locale, 'challengeQuiz.fastestAnswerDetail', {
        name: stats.fastest_answer.display_name,
        seconds: formatNumber(Math.round(Number(stats.fastest_answer.response_time_ms || 0) / 100) / 10, locale, { maximumFractionDigits: 1 }),
        question: Number(stats.fastest_answer.question_index || 0) + 1,
      }),
    });
  }
  if (stats.most_missed_question) {
    cards.push({
      key: 'missed',
      icon: '🪤',
      title: translate(locale, 'challengeQuiz.mostMissedQuestion'),
      quote: stats.most_missed_question.question,
      detail: translate(locale, 'challengeQuiz.mostMissedQuestionDetail', {
        correct: stats.most_missed_question.correct_count,
        players: stats.most_missed_question.player_count,
        count: stats.most_missed_question.correct_count,
      }),
    });
  }
  if (stats.best_streak) {
    cards.push({
      key: 'streak',
      icon: '🔥',
      title: translate(locale, 'challengeQuiz.bestStreak'),
      detail: translate(locale, 'challengeQuiz.bestStreakDetail', { name: stats.best_streak.display_name, count: stats.best_streak.streak }),
    });
  }
  if (cards.length === 0) return null;
  return (
    <div className={styles.funStats}>
      <h3>{translate(locale, 'challengeQuiz.funStats')}</h3>
      <div className={styles.funStatsGrid}>
        {cards.map((card) => (
          <article key={card.key} className={styles.funStatCard}>
            <span className={styles.funStatIcon} aria-hidden="true">{card.icon}</span>
            <strong>{card.title}</strong>
            {card.quote ? <p className={styles.funStatQuote} dir="auto">{card.quote}</p> : null}
            <p className={styles.funStatDetail}>{card.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function QuizFinalScreen({ locale, quiz, onRematch = null, rematchPending = false }) {
  const standings = Array.isArray(quiz.final_standings) ? quiz.final_standings : [];
  const status = quiz.final_standings_status || getQuizRankingStatus(quiz.final_standings, 'final_score');
  const questionHistory = Array.isArray(quiz.question_history) ? quiz.question_history : [];
  const winner = status === 'ready' ? standings[0] : null;
  const totalPlayers = standings.length;

  return (
    <section className={styles.screenCard} data-debrief-content>
      <ChallengeDebriefHeading />
      {winner ? <p className={styles.finalTitle}>{translate(locale, 'challengeQuiz.finalTitle')}</p> : null}
      {status === 'ready' ? <QuizPodium locale={locale} standings={standings} /> : null}

      <div className={styles.finalSummaryGrid} data-debrief-metrics>
        <article className={styles.metricCard}><span>{translate(locale, 'challengeQuiz.participants')}</span><strong>{status === 'ready' ? totalPlayers : '-'}</strong></article>
        <article className={styles.metricCard} data-debrief-primary><span>{translate(locale, 'challengeQuiz.winner')}</span><strong data-metric-text>{winner?.display_name || '-'}</strong></article>
        <article className={styles.metricCard}><span>{translate(locale, 'challengeQuiz.winningScore')}</span><strong>{winner ? formatPoints(locale, winner.score) : '-'}</strong></article>
      </div>

      <QuizFunStats locale={locale} stats={quiz.final_stats} />

      {onRematch ? (
        <div className={styles.hostActionRow}>
          <button type="button" className={styles.primaryButton} onClick={onRematch} disabled={rematchPending}>
            {translate(locale, rematchPending ? 'challengeQuiz.rematchPending' : 'challengeQuiz.rematch')}
          </button>
        </div>
      ) : null}

      <div className={styles.finalRankingBlock}>
        <h3>{translate(locale, 'challengeQuiz.detailedRanking')}</h3>
        <div className={styles.rankingList}>
          {status === 'ready'
            ? renderLeaderboardRows({ locale, rows: standings, showMedals: false })
            : <QuizRankingNotice locale={locale} status={status} />}
        </div>
      </div>

      {status === 'ready' ? (
        <ScoreBars rows={standings.map((entry) => ({ id: entry.participant_id, name: entry.display_name, score: entry.score }))} />
      ) : null}

      <details className={styles.finalDebriefBlock}>
        <summary>{translate(locale, 'challengeQuiz.reviewQuestions')}</summary>
        <div className={styles.debriefList}>
          {questionHistory.length > 0 ? questionHistory.map((entry) => {
            const sourceQuestion = entry?.question || {};
            const title = String(sourceQuestion?.question || sourceQuestion?.text || translate(locale, 'challengeQuiz.questionUnavailable'));
            const options = getQuizOptions(sourceQuestion);
            const answerIndex = normalizeQuizAnswerIndex(entry?.correct_choice_index, options.length)
              ?? normalizeQuizAnswerIndex(sourceQuestion?.correctAnswer, options.length);
            const answerLabel = Number.isInteger(answerIndex) && options[answerIndex]
              ? `${ANSWER_KEYS[answerIndex]}. ${String(options[answerIndex] || '')}`
              : translate(locale, 'challengeQuiz.answerUnavailable');
            return (
              <article key={`${entry?.question_id || title}-${entry?.question_index || 0}`} className={styles.debriefCard}>
                <p className={styles.debriefQuestion}>{`${translate(locale, 'challengeQuiz.question')} ${Number(entry?.question_index || 0) + 1}`}</p>
                <h3 className={styles.debriefTitle}>{title}</h3>
                <p className={styles.debriefAnswer}><strong>{translate(locale, 'challengeQuiz.correctAnswer2')}</strong> {answerLabel}</p>
                {entry?.explanation ? <p className={styles.debriefExplanation}>{String(entry.explanation)}</p> : null}
              </article>
            );
          }) : (
            <p className={styles.helperText}>{translate(locale, 'challengeQuiz.questionRecapUnavailableForThisSession')}</p>
          )}
        </div>
      </details>
    </section>
  );
}
