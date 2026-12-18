'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import useRealtimeChallenge from '@/lib/challenges/useRealtimeChallenge';
import { refreshChallengeStateBeforeStart } from '@/lib/challenges/useRealtimeChallenge';
import useFacilitatorTimerControls from '@/lib/challenges/useFacilitatorTimerControls';
import useChallengeChat from '@/lib/challenges/useChallengeChat';
import useConfirmedAction from '@/lib/challenges/useConfirmedAction';
import ChallengeActionFeedback from '../ChallengeActionFeedback';
import { DEFAULT_CHALLENGE_QUICK_MESSAGES } from '@/lib/challenges/chat-presets';
import { getTheQuizRulesPreset } from '@/lib/challenges/theQuizRules';
import ChallengeChatCard from '../ChallengeChatCard';
import ChallengeTimerCard from '../ChallengeTimerCard';
import ChallengeRulesPanel from '../ChallengeRulesPanel';
import ChallengeHeader from '../ChallengeHeader';
import ChallengePresentation from '../ChallengePresentation';
import {
  QuizCompactRanking,
  QuizFinalScreen,
  QuizHostConsole,
  QuizQuestionResultScreen,
  QuizQuestionScreen,
} from './TheQuizScreens';
import { getQuizOptions, getQuizRankingStatus, normalizeQuizAnswerIndex, shouldIgnoreQuizShortcut } from '@/lib/challenges/quiz-utils';
import styles from './TheQuiz.module.css';
import useI18n from '@/lib/i18n/useI18n';

function normalizeDisplayName(value, fallback) {
  const text = String(value || '').trim();
  return text || fallback;
}

function buildFallbackQuiz(runtimePayload, state, isFacilitator) {
  const config = state?.config || runtimePayload?.config || {};
  const participants = Array.isArray(state?.quiz?.participants) ? state.quiz.participants : [];

  return {
    phase: 'lobby',
    placeholder_mode: true,
    question_count: Number(config?.question_count || 9),
    question_duration_seconds: Number(config?.question_duration_seconds || config?.timer?.duration_seconds || 30),
    connected_count: Number(state?.participants_status?.connected_count || participants.length || 0),
    slot_count: Number(state?.participants_status?.slot_count || participants.length || 0),
    ready_count: Number(state?.quiz?.ready_count || 0),
    chat_enabled: config?.chat?.enabled !== false,
    quick_reactions_enabled: config?.chat?.quick_reactions_enabled !== false,
    leaderboard_enabled: config?.leaderboard?.enabled !== false,
    participants,
    question_index: 0,
    current_question: null,
    latest_question_result: null,
    question_history: Array.isArray(state?.quiz?.question_history) ? state.quiz.question_history : [],
    leaderboard: [],
    final_standings: [],
    answer_count: 0,
    can_control: Boolean(isFacilitator),
  };
}

function getQuestionId(quiz) {
  return String(
    quiz?.current_question?.id
    || `${String(quiz?.phase || 'lobby')}:${Number(quiz?.question_index || 0)}`
  );
}

function buildRankMap(entries = []) {
  return (Array.isArray(entries) ? entries : []).reduce((acc, item) => {
    const id = String(item?.participant_id || '');
    if (!id) return acc;
    acc[id] = Number(item?.rank || 0);
    return acc;
  }, {});
}

export default function TheQuizChallenge({ runtimePayload, socket, context, onChallengeCompleted }) {
  const { locale, t } = useI18n();
  const rulesPreset = useMemo(() => getTheQuizRulesPreset(locale), [locale]);
  const [displayedPhase, setDisplayedPhase] = useState('lobby');
  const [isPhaseFading, setIsPhaseFading] = useState(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [answerLocked, setAnswerLocked] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [revealRemainingSeconds, setRevealRemainingSeconds] = useState(null);
  const [rematchPending, setRematchPending] = useState(false);
  const [unreadChatPulse, setUnreadChatPulse] = useState(false);
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [reconnectState, setReconnectState] = useState('connected');
  const previousRanksRef = useRef({});
  const lastQuestionIdRef = useRef('');
  const submittedAnswersByQuestionIdRef = useRef({});
  const lastChatMessageIdRef = useRef('');
  const phaseFadeTimerRef = useRef(null);
  const reconnectSeenDisconnectRef = useRef(false);

  const {
    state,
    error,
    isFacilitator,
    emitEvent,
  } = useRealtimeChallenge({ runtimePayload, socket, context, onChallengeCompleted });

  const rawQuiz = state?.quiz || null;
  const answerAction = useConfirmedAction({ socket, emitEvent, state, resetKey: getQuestionId(rawQuiz), requiresRunningTimer: false });
  const timerControls = useFacilitatorTimerControls({
    socket,
    emitEvent,
    state,
    isFacilitator,
    pauseEvent: 'quiz.session.pause',
    resumeEvent: 'quiz.session.resume',
  });
  const quiz = useMemo(
    () => ({
      ...buildFallbackQuiz(runtimePayload, state, isFacilitator),
      ...(rawQuiz || {}),
      leaderboard: Array.isArray(rawQuiz?.leaderboard) ? rawQuiz.leaderboard : [],
      final_standings: Array.isArray(rawQuiz?.final_standings) ? rawQuiz.final_standings : [],
      leaderboard_status: getQuizRankingStatus(rawQuiz?.leaderboard, rawQuiz?.phase, { waiting: !state, unavailable: Boolean(error) }),
      final_standings_status: getQuizRankingStatus(rawQuiz?.final_standings, rawQuiz?.phase, { waiting: !state, unavailable: Boolean(error) }),
      current_question: rawQuiz?.current_question || null,
      latest_question_result: rawQuiz?.latest_question_result || null,
      question_history: Array.isArray(rawQuiz?.question_history) ? rawQuiz.question_history : [],
    }),
    [runtimePayload, state, isFacilitator, rawQuiz, error]
  );

  useEffect(() => {
    return () => {
      if (phaseFadeTimerRef.current) {
        window.clearTimeout(phaseFadeTimerRef.current);
      }
    };
  }, []);

  // La revanche est en cours dès que le quiz quitte l'écran final ; on relâche le bouton en cas d'échec.
  useEffect(() => {
    if (!rematchPending) return undefined;
    if (String(quiz?.phase || '') !== 'final_score') {
      setRematchPending(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setRematchPending(false), 8000);
    return () => window.clearTimeout(timer);
  }, [rematchPending, quiz?.phase]);

  useEffect(() => {
    const questionId = getQuestionId(quiz);
    if (lastQuestionIdRef.current !== questionId) {
      lastQuestionIdRef.current = questionId;
      setSelectedAnswerIndex(null);
      setAnswerLocked(false);
    }
  }, [quiz]);

  useEffect(() => {
    const endsAtValue = quiz?.question_ends_at;
    if (String(quiz?.status || '') === 'paused') {
      setRemainingSeconds(Math.max(0, Math.ceil(Number(quiz?.paused_remaining_ms || 0) / 1000)));
      return undefined;
    }
    if (!endsAtValue || String(quiz?.phase || '') !== 'question_live') {
      setRemainingSeconds(Number(quiz?.question_duration_seconds || 0));
      return;
    }

    function refreshRemaining() {
      const endMs = new Date(endsAtValue).getTime();
      if (!Number.isFinite(endMs)) {
        setRemainingSeconds(Number(quiz?.question_duration_seconds || 0));
        return;
      }
      const next = Math.max(0, Math.ceil((endMs - Date.now()) / 1000));
      setRemainingSeconds(next);
    }

    refreshRemaining();
    const timer = window.setInterval(refreshRemaining, 250);
    return () => window.clearInterval(timer);
  }, [quiz?.paused_remaining_ms, quiz?.question_ends_at, quiz?.phase, quiz?.question_duration_seconds, quiz?.status]);

  // Compte à rebours de la révélation, jusqu'à la question suivante.
  useEffect(() => {
    const endsAtValue = quiz?.latest_question_result?.next_at || quiz?.question_ends_at;
    if (String(quiz?.phase || '') !== 'question_result' || String(quiz?.status || '') === 'paused' || !endsAtValue) {
      setRevealRemainingSeconds(null);
      return undefined;
    }
    function refreshReveal() {
      const endMs = new Date(endsAtValue).getTime();
      setRevealRemainingSeconds(Number.isFinite(endMs) ? Math.max(0, Math.ceil((endMs - Date.now()) / 1000)) : null);
    }
    refreshReveal();
    const timer = window.setInterval(refreshReveal, 250);
    return () => window.clearInterval(timer);
  }, [quiz?.phase, quiz?.status, quiz?.question_ends_at, quiz?.latest_question_result?.next_at]);

  useEffect(() => {
    if (!socket || !socket.connected) return;
    emitEvent('quiz.request_state', {});
  }, [socket, socket?.connected, emitEvent]);

  useEffect(() => {
    if (!socket) return;
    if (socket.connected) {
      setReconnectState(reconnectSeenDisconnectRef.current ? 'reconnected' : 'connected');
      const timer = window.setTimeout(() => setReconnectState('connected'), 2200);
      return () => window.clearTimeout(timer);
    }
    reconnectSeenDisconnectRef.current = true;
    setReconnectState('reconnecting');
    return undefined;
  }, [socket, socket?.connected]);

  const rules = useMemo(() => ({
    objective: rulesPreset.objective,
    facilitator: [...rulesPreset.facilitator],
    participant: [...rulesPreset.participant],
    footnote: rulesPreset.footnote,
  }), [rulesPreset]);
  const challengeName = String(rulesPreset?.challengeName || 'The Quiz').trim();
  const challengeSubtitle = String(rulesPreset?.subtitle || '').trim();
  const rulesParticipantsMeta = useMemo(() => ({
    min: rulesPreset.participants.min,
    recommended: rulesPreset.participants.recommended,
    max: rulesPreset.participants.max,
  }), [rulesPreset]);

  const chatEnabled = Boolean(socket) && quiz.chat_enabled;
  const author = normalizeDisplayName(
    context?.displayName || runtimePayload?.context?.displayName,
    isFacilitator ? t('challengeQuiz.host') : 'Participant'
  );
  const {
    chatInput,
    setChatInput,
    chatMessages,
    submitChat,
    sendQuickChat,
    chatDelivery,
  } = useChallengeChat({
    socket,
    emitEvent,
    author,
    enabled: chatEnabled,
    maxMessages: 100,
    maxLength: 240,
  });

  const quickMessages = useMemo(
    () => [...DEFAULT_CHALLENGE_QUICK_MESSAGES],
    []
  );

  useEffect(() => {
    if (!Array.isArray(chatMessages) || chatMessages.length === 0) return;
    const latest = chatMessages[chatMessages.length - 1];
    const latestId = String(latest?.id || '');
    if (!latestId || latestId === lastChatMessageIdRef.current) return;
    lastChatMessageIdRef.current = latestId;

    if (String(latest?.author || '') !== author) {
      setUnreadChatPulse(true);
      setUnreadChatCount((value) => value + 1);
      const timer = window.setTimeout(() => setUnreadChatPulse(false), 1800);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [chatMessages, author]);

  useEffect(() => {
    if (chatInput) {
      setUnreadChatCount(0);
    }
  }, [chatInput]);

  const rankMovementByParticipantId = useMemo(() => {
    const currentRanks = buildRankMap(quiz.leaderboard || []);
    const previous = previousRanksRef.current;
    const movement = {};

    Object.keys(currentRanks).forEach((participantId) => {
      const prevRank = Number(previous[participantId] || 0);
      const nextRank = Number(currentRanks[participantId] || 0);
      if (!prevRank || !nextRank) return;
      if (nextRank < prevRank) movement[participantId] = 'up';
      if (nextRank > prevRank) movement[participantId] = 'down';
    });

    previousRanksRef.current = currentRanks;
    return movement;
  }, [quiz.leaderboard]);

  const activePhase = String(quiz.phase || 'lobby');

  useEffect(() => {
    if (!displayedPhase) {
      setDisplayedPhase(activePhase);
      return;
    }
    if (displayedPhase === activePhase) return;

    setIsPhaseFading(true);
    if (phaseFadeTimerRef.current) {
      window.clearTimeout(phaseFadeTimerRef.current);
    }
    phaseFadeTimerRef.current = window.setTimeout(() => {
      setDisplayedPhase(activePhase);
      setIsPhaseFading(false);
      phaseFadeTimerRef.current = null;
    }, 180);
  }, [activePhase, displayedPhase]);

  const renderedPhase = displayedPhase || activePhase;
  const phaseQuizView = quiz;
  const participantId = String(context?.userId || context?.participantId || runtimePayload?.context?.participantId || '');
  const isStarted = renderedPhase !== 'lobby';
  const connectedCount = Number(quiz?.connected_count || 0);
  const canStartQuiz = connectedCount >= 2;
  const timerStatus = String(quiz?.status || '').trim().toLowerCase() === 'paused'
    ? 'paused'
    : activePhase === 'question_live'
      ? 'running'
      : activePhase === 'final_score'
        ? 'completed'
        : 'idle';
  const timerRemainingSeconds = activePhase === 'question_live'
    ? remainingSeconds
    : Number(quiz?.question_duration_seconds || 30);
  const timerDurationSeconds = Number(quiz?.question_duration_seconds || 30);
  const leaderboardVisible = Boolean(quiz?.leaderboard_enabled) && isStarted;

  function handleHostAction(type) {
    if (!type) return;
    refreshChallengeStateBeforeStart(emitEvent);
    emitEvent(type, {});
  }

  function handleHostNext() {
    emitEvent('quiz.question.skip', {});
  }

  function handleRematch() {
    if (rematchPending) return;
    setRematchPending(true);
    emitEvent('quiz.session.rematch', {});
  }

  // Un seul geste : toucher une réponse l'envoie et la verrouille.
  function handleAnswer(rawIndex) {
    const index = normalizeQuizAnswerIndex(rawIndex, getQuizOptions(quiz.current_question).length);
    if (index === null || answerLocked || answerAction.busy || activePhase !== 'question_live' || quiz?.status === 'paused' || isFacilitator || !socket?.connected) return;
    const questionId = getQuestionId(quiz);
    setSelectedAnswerIndex(index);
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(25); } catch { /* vibration non disponible */ }
    }
    answerAction.run({
      type: 'quiz.answer.submit',
      payload: { selected_option: index },
      isAvailable: (snapshot) => snapshot?.quiz?.phase === 'question_live' && getQuestionId(snapshot.quiz) === questionId,
      isConfirmed: (snapshot) => getQuestionId(snapshot?.quiz) === questionId
        && (snapshot?.quiz?.answered_participant_ids || []).map(String).includes(participantId),
      // La salle apprend qui a répondu, jamais quoi : la confirmation porte sur le joueur et la question.
      isConfirmedEvent: (packet) => packet?.type === 'answer_submitted' && packet.payload?.accepted === true && String(packet.payload.participant_id) === participantId && String(packet.payload.question_id) === questionId,
      onConfirmed: () => {
        submittedAnswersByQuestionIdRef.current[questionId] = index;
        setAnswerLocked(true);
      },
    });
  }

  const myResultQuestionId = String(quiz?.latest_question_result?.question_id ?? '') || getQuestionId(quiz);
  const mySelectedAnswerForResult = submittedAnswersByQuestionIdRef.current[myResultQuestionId];

  useEffect(() => {
    if (activePhase !== 'question_live' || isFacilitator) return;

    function onKeyDown(event) {
      if (answerLocked || answerAction.busy || !socket?.connected || shouldIgnoreQuizShortcut(event)) return;
      const key = String(event.key || '').trim();
      if (['1', '2', '3', '4'].includes(key)) {
        const index = normalizeQuizAnswerIndex(Number(key) - 1, getQuizOptions(quiz.current_question).length);
        if (index !== null) {
          event.preventDefault();
          handleAnswer(index);
        }
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function renderParticipantScreen() {
    if (renderedPhase === 'question_live') {
      return (
        <QuizQuestionScreen
          locale={locale}
          quiz={phaseQuizView}
          isFacilitator={isFacilitator}
          selectedAnswerIndex={selectedAnswerIndex}
          onAnswer={handleAnswer}
          isAnswerLocked={answerLocked || answerAction.busy}
          isAnswerPending={answerAction.busy}
          isConnected={Boolean(socket?.connected) && quiz?.status !== 'paused'}
          myParticipantId={participantId}
          onHostReveal={isFacilitator ? handleHostNext : null}
        />
      );
    }
    if (renderedPhase === 'question_result') {
      return (
        <QuizQuestionResultScreen
          locale={locale}
          quiz={phaseQuizView}
          myParticipantId={participantId}
          mySelectedAnswerIndex={mySelectedAnswerForResult}
          isFacilitator={isFacilitator}
          nextInSeconds={revealRemainingSeconds}
          isLastQuestion={Number(quiz?.question_index || 0) + 1 >= Number(quiz?.question_count || 0)}
          onHostNext={isFacilitator ? handleHostNext : null}
        />
      );
    }
    if (renderedPhase === 'final_score') {
      return (
        <QuizFinalScreen
          locale={locale}
          quiz={phaseQuizView}
          onRematch={isFacilitator ? handleRematch : null}
          rematchPending={rematchPending}
        />
      );
    }

    return (
      <section className={styles.screenCard}>
        <div className={styles.screenHeader}>
          <div>
            <p className={styles.kicker}>The Quiz</p>
            <h2 className={styles.screenTitle}>{t('challengeQuiz.lobbyTitle')}</h2>
          </div>
          <span className={styles.phaseBadge}>{t('challengeQuiz.ready')}</span>
        </div>

        <p className={styles.helperText}>{t('challengeQuiz.lobbyHint')}</p>
      </section>
    );
  }

  return (
    <ChallengePresentation as="main" className={styles.pageShell} isDebrief={renderedPhase === 'final_score'}>
      <section className={styles.challengeBoard} data-debrief-host>
        <ChallengeHeader
          title={challengeName}
          subtitle={challengeSubtitle || t('challengeQuiz.realTimeMultiplayerGeneralKnowledgeQuiz')}
          uppercaseSubtitle={false}
          timer={isStarted ? { remainingSeconds: timerRemainingSeconds } : null}
          headerAction={isStarted ? (
            <ChallengeRulesPanel
              inHeader
              challengeName={challengeName}
              isStarted={isStarted}
              isFacilitator={isFacilitator}
              showPrestartCard={false}
              objective={rules.objective}
              participantsMeta={rulesParticipantsMeta}
              facilitatorRules={rules.facilitator}
              participantRules={rules.participant}
              footnote={rules.footnote}
            />
          ) : null}
        />

        <div className="challenge-mobile-timer">
          <ChallengeTimerCard
            isStarted={isStarted}
            title={t('challengeQuiz.timer')}
            remainingSeconds={timerRemainingSeconds}
            durationSeconds={timerDurationSeconds}
            status={timerStatus}
            isFacilitator={isFacilitator}
            onPause={timerControls.pause}
            onResume={timerControls.resume}
            controlPending={timerControls.busy}
            controlFeedback={timerControls.feedback}
            waitingText=""
          />
        </div>
        {error ? <div className={styles.errorBanner}>{error}</div> : null}
        {reconnectState === 'reconnecting' ? <div className={styles.reconnectBanner}>{t('challengeQuiz.reconnectingRestoringActiveQuestion')}</div> : null}
        {reconnectState === 'reconnected' ? <div className={styles.reconnectBannerSuccess}>{t('challengeQuiz.connectionRestored')}</div> : null}

        <section className={styles.mainGrid} data-challenge-layout>
          <div className={styles.primaryColumn}>
            {!isStarted ? (
              <ChallengeRulesPanel
                challengeName={challengeName}
                isStarted={isStarted}
                isFacilitator={isFacilitator}
                showPrestartCard
                objective={rules.objective}
                participantsMeta={rulesParticipantsMeta}
                facilitatorRules={rules.facilitator}
                participantRules={rules.participant}
                footnote={rules.footnote}
                onStart={isFacilitator ? () => handleHostAction('quiz.session.start') : null}
                startDisabled={!canStartQuiz}
                startStatusText={isFacilitator && !canStartQuiz ? t('challengeCommon.notEnoughParticipants') : ''}
              />
            ) : (
              <div className={`${styles.phaseTransitionCard} ${isPhaseFading ? styles.phaseTransitionCardExit : styles.phaseTransitionCardEnter}`}>
                {renderParticipantScreen()}
              </div>
            )}

            {isFacilitator && isStarted && renderedPhase === 'question_live' ? (
              <QuizHostConsole locale={locale} quiz={phaseQuizView} />
            ) : null}

            {!isFacilitator && activePhase === 'question_live' ? <ChallengeActionFeedback feedback={answerAction.feedback} /> : null}

          </div>

          <aside className={styles.sideColumn}>
            <div className="challenge-desktop-timer">
              <ChallengeTimerCard
                isStarted={isStarted}
                title={t('challengeQuiz.timer')}
                remainingSeconds={timerRemainingSeconds}
                durationSeconds={timerDurationSeconds}
                status={timerStatus}
                isFacilitator={isFacilitator}
                onPause={timerControls.pause}
                onResume={timerControls.resume}
                controlPending={timerControls.busy}
                controlFeedback={timerControls.feedback}
                waitingText=""
              />
            </div>

            {chatEnabled ? (
              <div className={styles.sideStack}>
                <div className={`${styles.chatWrap} ${unreadChatPulse ? styles.chatWrapPulse : ''}`}>
                  {unreadChatCount > 0 ? <span className={styles.chatNotifBadge}>{unreadChatCount}</span> : null}
                  <ChallengeChatCard
                  title={t('challengeQuiz.chat')}
                  messages={chatMessages}
                  currentAuthor={author}
                  inputValue={chatInput}
                  onInputChange={setChatInput}
                  onSubmit={submitChat}
                  delivery={chatDelivery}
                  quickMessages={quiz.quick_reactions_enabled ? quickMessages : []}
                  onQuickMessage={sendQuickChat}
                  emptyText={t('challengeQuiz.noMessagesYet')}
                  />
                </div>

                {leaderboardVisible && renderedPhase !== 'final_score' ? (
                  <QuizCompactRanking
                    locale={locale}
                    quiz={phaseQuizView}
                    myParticipantId={participantId}
                    collapsed={renderedPhase === 'question_live'}
                    rankMovementByParticipantId={rankMovementByParticipantId}
                  />
                ) : null}

              </div>
            ) : renderedPhase !== 'final_score' ? (
              <div className={styles.sideStack}>
                <section className={styles.screenCard}>
                  <div className={styles.screenHeader}>
                    <div>
                      <p className={styles.kicker}>{t('challengeQuiz.chat')}</p>
                      <h2 className={styles.screenTitle}>{t('challengeQuiz.chatDisabledForThisSession')}</h2>
                    </div>
                  </div>
                  <p className={styles.helperText}>{t('challengeQuiz.theChallengeStillKeepsRealTime')}</p>
                </section>
                {leaderboardVisible ? (
                  <QuizCompactRanking
                    locale={locale}
                    quiz={phaseQuizView}
                    myParticipantId={participantId}
                    collapsed={renderedPhase === 'question_live'}
                    rankMovementByParticipantId={rankMovementByParticipantId}
                  />
                ) : null}
              </div>
            ) : null}
          </aside>
        </section>
      </section>
    </ChallengePresentation>
  );
}