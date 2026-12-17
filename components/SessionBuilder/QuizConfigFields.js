'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './QuizConfigFields.module.css';
import { fetchAPI } from '@/lib/api';
import { formatNumber } from '@/lib/i18n/format';
import {
  COMPANY_ROUND_MAX,
  COMPANY_ROUND_MIN,
  EXPLANATION_MAX_LENGTH,
  OPTION_MAX_LENGTH,
  QUESTION_MAX_LENGTH,
  QUIZ_DEFAULT_SECONDS,
  QUIZ_TIME_CHOICES,
  asCompanyQuestion,
  companyQuestionIssue,
  emptyCompanyQuestion,
  estimateQuizMinutes,
  isBlankCompanyQuestion,
  playableCompanyQuestionCount,
} from '@/lib/session-builder/quizCompanyRound.mjs';

function useQuizCategories(locale) {
  const [state, setState] = useState({ status: 'loading', categories: [] });
  useEffect(() => {
    let cancelled = false;
    setState((previous) => ({ ...previous, status: 'loading' }));
    fetchAPI(`/quiz/categories?locale=${encodeURIComponent(locale)}`)
      .then((payload) => {
        if (cancelled) return;
        setState({ status: 'ready', categories: Array.isArray(payload?.categories) ? payload.categories : [] });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', categories: [] });
      });
    return () => { cancelled = true; };
  }, [locale]);
  return state;
}

export default function QuizConfigFields({ config, updateValue, locale, t }) {
  const { status, categories } = useQuizCategories(locale);
  const selected = useMemo(
    () => (Array.isArray(config?.categories) ? config.categories.map(String) : []),
    [config?.categories]
  );
  const questionCount = Number(config?.question_count) || 9;
  const seconds = Number(config?.question_duration_seconds) || QUIZ_DEFAULT_SECONDS;
  const timeChoices = QUIZ_TIME_CHOICES.includes(seconds) ? QUIZ_TIME_CHOICES : [...QUIZ_TIME_CHOICES, seconds].sort((a, b) => a - b);
  const round = config?.company_round && typeof config.company_round === 'object' ? config.company_round : {};
  const roundEnabled = round.enabled === true;
  const roundQuestions = (Array.isArray(round.questions) ? round.questions : []).map(asCompanyQuestion);
  const playableCompanyCount = playableCompanyQuestionCount(round);

  const knownSlugs = new Set(categories.map((category) => category.slug));
  const activeSelection = selected.filter((slug) => knownSlugs.has(slug));
  const availableCount = (activeSelection.length ? categories.filter((category) => activeSelection.includes(category.slug)) : categories)
    .reduce((sum, category) => sum + Number(category.question_count || 0), 0);
  const totalQuestions = questionCount + playableCompanyCount;
  const estimatedMinutes = estimateQuizMinutes(totalQuestions, seconds);

  function toggleCategory(slug) {
    const next = selected.includes(slug) ? selected.filter((item) => item !== slug) : [...selected, slug];
    updateValue('categories', next);
  }

  function setRoundQuestions(nextQuestions) {
    updateValue('company_round', { ...round, enabled: roundEnabled, questions: nextQuestions });
  }

  function updateQuestion(index, patch) {
    setRoundQuestions(roundQuestions.map((entry, position) => (position === index ? { ...entry, ...patch } : entry)));
  }

  function updateOption(index, optionIndex, value) {
    const entry = roundQuestions[index];
    updateQuestion(index, { options: entry.options.map((option, position) => (position === optionIndex ? value : option)) });
  }

  function toggleRound(enabled) {
    const questions = roundQuestions.length ? roundQuestions : [emptyCompanyQuestion(), emptyCompanyQuestion(), emptyCompanyQuestion()];
    updateValue('company_round', { ...round, enabled, questions: enabled ? questions : roundQuestions });
  }

  return (
    <>
      <fieldset className={styles.group}>
        <legend className={styles.legend}>{t('builder.quiz.themesTitle')}</legend>
        <p className={styles.help}>{t('builder.quiz.themesHelp')}</p>
        {status === 'error' ? (
          <p className={styles.notice} role="status">{t('builder.quiz.themesUnavailable')}</p>
        ) : (
          <div className={styles.chips} aria-busy={status === 'loading'}>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={activeSelection.length === 0}
              onClick={() => updateValue('categories', [])}
            >
              {t('builder.quiz.allThemes')}
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                className={styles.chip}
                aria-pressed={activeSelection.includes(category.slug)}
                onClick={() => toggleCategory(category.slug)}
              >
                <span dir="auto">{category.label}</span>
                <span className={styles.chipCount}>{formatNumber(category.question_count, locale)}</span>
              </button>
            ))}
          </div>
        )}
        {status === 'ready' ? (
          <p className={styles.help} aria-live="polite">
            {t('builder.quiz.availableQuestions', { count: availableCount })}
            {activeSelection.length > 0 && availableCount < questionCount ? ` ${t('builder.quiz.topUpNotice')}` : ''}
          </p>
        ) : null}
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>{t('builder.quiz.timeTitle')}</legend>
        <div className={styles.chips} role="radiogroup" aria-label={t('builder.quiz.timeTitle')}>
          {timeChoices.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              className={styles.chip}
              aria-checked={seconds === value}
              onClick={() => updateValue('question_duration_seconds', value)}
            >
              {t('builder.quiz.seconds', { count: value })}
            </button>
          ))}
        </div>
        <p className={styles.help}>{t('builder.quiz.estimatedDuration', { count: estimatedMinutes, questions: totalQuestions })}</p>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.legend}>{t('builder.quiz.companyTitle')}</legend>
        <label className={styles.switchRow} htmlFor="quizCompanyRound">
          <input
            id="quizCompanyRound"
            type="checkbox"
            checked={roundEnabled}
            onChange={(event) => toggleRound(event.target.checked)}
          />
          <span>
            <strong>{t('builder.quiz.companyToggle')}</strong>
            <span className={styles.help}>{t('builder.quiz.companyHelp', { min: COMPANY_ROUND_MIN, max: COMPANY_ROUND_MAX })}</span>
          </span>
        </label>

        {roundEnabled ? (
          <div className={styles.companyList}>
            {roundQuestions.map((entry, index) => {
              const issue = isBlankCompanyQuestion(entry) ? '' : companyQuestionIssue(entry);
              const baseId = `quizCompany${index}`;
              return (
                <div key={index} className={styles.companyCard}>
                  <div className={styles.companyCardHeader}>
                    <label htmlFor={`${baseId}Question`} className={styles.companyCardTitle}>
                      {t('builder.quiz.companyQuestionLabel', { number: index + 1 })}
                    </label>
                    <button
                      type="button"
                      className={styles.linkButton}
                      onClick={() => setRoundQuestions(roundQuestions.filter((_, position) => position !== index))}
                    >
                      {t('builder.quiz.companyRemove')}
                    </button>
                  </div>
                  <textarea
                    id={`${baseId}Question`}
                    className={styles.input}
                    rows={2}
                    dir="auto"
                    maxLength={QUESTION_MAX_LENGTH}
                    placeholder={t('builder.quiz.companyQuestionPlaceholder')}
                    value={entry.question}
                    onChange={(event) => updateQuestion(index, { question: event.target.value })}
                  />
                  <div className={styles.optionList} role="radiogroup" aria-label={t('builder.quiz.companyCorrectLabel')}>
                    {entry.options.map((option, optionIndex) => (
                      <div key={optionIndex} className={styles.optionRow}>
                        <input
                          type="radio"
                          name={`${baseId}Correct`}
                          checked={entry.correct_answer === optionIndex}
                          onChange={() => updateQuestion(index, { correct_answer: optionIndex })}
                          aria-label={t('builder.quiz.companyMarkCorrect', { letter: String.fromCharCode(65 + optionIndex) })}
                        />
                        <input
                          type="text"
                          className={styles.input}
                          dir="auto"
                          maxLength={OPTION_MAX_LENGTH}
                          placeholder={t(entry.correct_answer === optionIndex ? 'builder.quiz.companyCorrectPlaceholder' : 'builder.quiz.companyWrongPlaceholder')}
                          value={option}
                          onChange={(event) => updateOption(index, optionIndex, event.target.value)}
                          aria-label={t('builder.quiz.companyOptionLabel', { letter: String.fromCharCode(65 + optionIndex) })}
                        />
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    className={styles.input}
                    dir="auto"
                    maxLength={EXPLANATION_MAX_LENGTH}
                    placeholder={t('builder.quiz.companyExplanationPlaceholder')}
                    value={entry.explanation}
                    onChange={(event) => updateQuestion(index, { explanation: event.target.value })}
                    aria-label={t('builder.quiz.companyExplanationLabel')}
                  />
                  {issue ? <p className={styles.issue}>{t(`builder.quiz.issues.${issue}`)}</p> : null}
                </div>
              );
            })}
            <div className={styles.companyFooter}>
              <span aria-live="polite">{t('builder.quiz.companyCount', { count: playableCompanyCount, max: COMPANY_ROUND_MAX })}</span>
              <button
                type="button"
                className="btn-secondary"
                disabled={roundQuestions.length >= COMPANY_ROUND_MAX}
                onClick={() => setRoundQuestions([...roundQuestions, emptyCompanyQuestion()])}
              >
                {t('builder.quiz.companyAdd')}
              </button>
            </div>
          </div>
        ) : null}
      </fieldset>
    </>
  );
}
