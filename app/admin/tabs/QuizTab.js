"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import styles from './QuizTab.module.css';
import { fetchAPI } from '@/lib/api';
import { formatNumber } from '@/lib/i18n/format';
import {
  distributionPercents,
  filterQuestions,
  questionFlag,
  sortQuestions,
  summarizeQuestions,
  topWrongAnswer,
} from '@/lib/admin/quizStats.mjs';

const PAGE_SIZE = 40;
const ANSWER_LETTERS = ['A', 'B', 'C', 'D'];
const EMPTY_FILTERS = { search: '', category: '', locale: '', status: '', flag: '', source: '' };

// Onglet « quiz » de la console admin : banque de questions et taux de réussite par question.
// Contrairement aux autres onglets, il charge et modifie ses propres données.
export default function QuizTab({ locale, t }) {
  const [questions, setQuestions] = useState([]);
  const [globalStats, setGlobalStats] = useState(null);
  const [status, setStatus] = useState('loading');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortKey, setSortKey] = useState('success_asc');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [message, setMessage] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const load = useCallback(async () => {
    setStatus((current) => (current === 'ready' ? 'refreshing' : 'loading'));
    try {
      const [questionPayload, statsPayload] = await Promise.all([
        fetchAPI('/quiz/admin/questions/stats'),
        fetchAPI('/quiz/admin/stats').catch(() => null),
      ]);
      setQuestions(Array.isArray(questionPayload?.questions) ? questionPayload.questions : []);
      setGlobalStats(statsPayload);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters, sortKey]);

  const summary = useMemo(() => summarizeQuestions(questions), [questions]);
  const categories = useMemo(() => {
    const bySlug = new Map();
    for (const question of questions) {
      if (question.category?.slug) bySlug.set(question.category.slug, question.category.label);
    }
    return Array.from(bySlug.entries()).sort((a, b) => a[1].localeCompare(b[1], locale));
  }, [questions, locale]);
  const visible = useMemo(
    () => sortQuestions(filterQuestions(questions, filters), sortKey),
    [questions, filters, sortKey]
  );

  const number = (value) => formatNumber(Number(value || 0), locale);
  const percent = (value) => (value == null ? '—' : t('adminQuiz.percent', { value: number(value) }));
  const seconds = (millis) => (millis == null
    ? '—'
    : t('adminQuiz.seconds', { value: formatNumber(Math.round(millis / 100) / 10, locale, { maximumFractionDigits: 1 }) }));

  function setFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  async function toggleActive(question) {
    setBusyId(question.id);
    setMessage(null);
    try {
      await fetchAPI(`/quiz/admin/questions/${question.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: !question.is_active }),
      });
      setQuestions((current) => current.map((item) => (item.id === question.id ? { ...item, is_active: !question.is_active } : item)));
      setMessage({ tone: 'success', text: t(question.is_active ? 'adminQuiz.deactivated' : 'adminQuiz.activated') });
    } catch {
      setMessage({ tone: 'error', text: t('adminQuiz.toggleFailed') });
    } finally {
      setBusyId(null);
    }
  }

  async function syncBank() {
    setSyncing(true);
    setMessage(null);
    try {
      const result = await fetchAPI('/quiz/admin/questions/seed', { method: 'POST', body: '{}' });
      setMessage({
        tone: 'success',
        text: t('adminQuiz.syncDone', { created: number(result?.created_count), updated: number(result?.updated_count) }),
      });
      await load();
    } catch {
      setMessage({ tone: 'error', text: t('adminQuiz.syncFailed') });
    } finally {
      setSyncing(false);
    }
  }

  const statCards = [
    { key: 'active', value: `${number(summary.active)} / ${number(summary.total)}`, label: t('adminQuiz.activeQuestions') },
    { key: 'fr', value: number(summary.byLocale.fr), label: t('adminQuiz.playableIn', { language: t('adminQuiz.languages.fr') }) },
    { key: 'en', value: number(summary.byLocale.en), label: t('adminQuiz.playableIn', { language: t('adminQuiz.languages.en') }) },
    { key: 'ar', value: number(summary.byLocale.ar), label: t('adminQuiz.playableIn', { language: t('adminQuiz.languages.ar') }) },
    { key: 'quizzes', value: number(globalStats?.sessions?.finished), label: t('adminQuiz.finishedQuizzes') },
    { key: 'answers', value: number(summary.answers), label: t('adminQuiz.answers') },
    { key: 'rate', value: percent(summary.successRate), label: t('adminQuiz.averageSuccess'), highlight: true },
  ];
  const flagChips = [
    { flag: 'hard', count: summary.hard },
    { flag: 'easy', count: summary.easy },
    { flag: 'unplayed', count: summary.unplayed },
  ];

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{t('adminQuiz.title')}</h1>
          <p className={styles.subtitle}>{t('adminQuiz.subtitle')}</p>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className="btn-secondary" onClick={load} disabled={status === 'loading' || status === 'refreshing'}>
            {status === 'refreshing' ? t('adminQuiz.refreshing') : t('adminQuiz.refresh')}
          </button>
          <button type="button" className="btn-primary" onClick={syncBank} disabled={syncing || status === 'loading'}>
            {syncing ? t('adminQuiz.syncing') : t('adminQuiz.sync')}
          </button>
        </div>
      </div>

      {message ? (
        <p className={message.tone === 'error' ? styles.messageError : styles.messageSuccess} role="status">{message.text}</p>
      ) : null}

      {status === 'loading' ? <p className={styles.muted}>{t('adminQuiz.loading')}</p> : null}
      {status === 'error' ? (
        <div className="admin-panel-card">
          <p className={styles.messageError} role="alert">{t('adminQuiz.loadFailed')}</p>
          <button type="button" className="btn-secondary" onClick={load}>{t('adminQuiz.retry')}</button>
        </div>
      ) : null}

      {status === 'ready' || status === 'refreshing' ? (
        <>
          <div className="admin-stat-grid">
            {statCards.map((card) => (
              <div key={card.key} className={`admin-stat-card${card.highlight ? ' admin-stat-card--highlight' : ''}`}>
                <p className="admin-stat-card__value">{card.value}</p>
                <p className="admin-stat-card__label">{card.label}</p>
              </div>
            ))}
          </div>

          <div className="admin-panel-card">
            <div className={styles.flagRow}>
              {flagChips.map(({ flag, count }) => (
                <button
                  key={flag}
                  type="button"
                  className={`${styles.flagChip} ${styles[`flag_${flag}`]}`}
                  aria-pressed={filters.flag === flag}
                  onClick={() => setFilter('flag', filters.flag === flag ? '' : flag)}
                >
                  {t(`adminQuiz.flags.${flag}`, { count })}
                </button>
              ))}
            </div>
            <p className={styles.muted}>{t('adminQuiz.flagHelp')}</p>

            <div className={styles.filters}>
              <label className={styles.searchField}>
                <span>{t('adminQuiz.search')}</span>
                <input
                  type="search"
                  value={filters.search}
                  placeholder={t('adminQuiz.searchPlaceholder')}
                  onChange={(event) => setFilter('search', event.target.value)}
                />
              </label>
              <label>
                <span>{t('adminQuiz.theme')}</span>
                <select value={filters.category} onChange={(event) => setFilter('category', event.target.value)}>
                  <option value="">{t('adminQuiz.allThemes')}</option>
                  {categories.map(([slug, label]) => <option key={slug} value={slug}>{label}</option>)}
                </select>
              </label>
              <label>
                <span>{t('adminQuiz.language')}</span>
                <select value={filters.locale} onChange={(event) => setFilter('locale', event.target.value)}>
                  <option value="">{t('adminQuiz.allLanguages')}</option>
                  <option value="en">{t('adminQuiz.availableIn', { language: t('adminQuiz.languages.en') })}</option>
                  <option value="ar">{t('adminQuiz.availableIn', { language: t('adminQuiz.languages.ar') })}</option>
                  <option value="fr-only">{t('adminQuiz.frenchOnly')}</option>
                </select>
              </label>
              <label>
                <span>{t('adminQuiz.status')}</span>
                <select value={filters.status} onChange={(event) => setFilter('status', event.target.value)}>
                  <option value="">{t('adminQuiz.allStatuses')}</option>
                  <option value="active">{t('adminQuiz.activeOnly')}</option>
                  <option value="inactive">{t('adminQuiz.inactiveOnly')}</option>
                </select>
              </label>
              <label>
                <span>{t('adminQuiz.source')}</span>
                <select value={filters.source} onChange={(event) => setFilter('source', event.target.value)}>
                  <option value="">{t('adminQuiz.allSources')}</option>
                  <option value="bank">{t('adminQuiz.sources.bank')}</option>
                  <option value="admin">{t('adminQuiz.sources.admin')}</option>
                </select>
              </label>
              <label>
                <span>{t('adminQuiz.sort')}</span>
                <select value={sortKey} onChange={(event) => setSortKey(event.target.value)}>
                  <option value="success_asc">{t('adminQuiz.sorts.success_asc')}</option>
                  <option value="success_desc">{t('adminQuiz.sorts.success_desc')}</option>
                  <option value="played_desc">{t('adminQuiz.sorts.played_desc')}</option>
                  <option value="recent">{t('adminQuiz.sorts.recent')}</option>
                </select>
              </label>
            </div>

            <div className={styles.resultBar}>
              <span aria-live="polite">{t('adminQuiz.resultCount', { count: visible.length })}</span>
              {Object.values(filters).some(Boolean) ? (
                <button type="button" className={styles.linkButton} onClick={() => setFilters(EMPTY_FILTERS)}>
                  {t('adminQuiz.clearFilters')}
                </button>
              ) : null}
            </div>

            {visible.length === 0 ? <p className={styles.muted}>{t('adminQuiz.noResult')}</p> : null}

            <ul className={styles.list}>
              {visible.slice(0, visibleCount).map((question) => {
                const flag = questionFlag(question);
                const isOpen = openId === question.id;
                const rate = question.stats?.success_rate;
                const percents = isOpen ? distributionPercents(question) : null;
                const trap = isOpen ? topWrongAnswer(question) : null;
                const detailId = `quiz-question-${question.id}`;
                return (
                  <li key={question.id} className={`${styles.item}${question.is_active ? '' : ` ${styles.itemInactive}`}`}>
                    <button
                      type="button"
                      className={styles.rowButton}
                      aria-expanded={isOpen}
                      aria-controls={detailId}
                      onClick={() => setOpenId(isOpen ? null : question.id)}
                    >
                      <span className={styles.rowMain}>
                        <span className={styles.questionText} lang="fr" dir="auto">{question.question}</span>
                        <span className={styles.meta}>
                          {question.category ? <span className={styles.badge}>{question.category.label}</span> : null}
                          {question.locales.map((code) => <span key={code} className={styles.localeBadge}>{code.toUpperCase()}</span>)}
                          <span className={styles.metaText}>{t(`adminQuiz.sources.${question.source}`)}</span>
                          {!question.is_active ? <span className={styles.inactiveBadge}>{t('adminQuiz.inactive')}</span> : null}
                          {flag ? <span className={`${styles.flagBadge} ${styles[`flag_${flag}`]}`}>{t(`adminQuiz.flagLabels.${flag}`)}</span> : null}
                        </span>
                      </span>
                      <span className={styles.rowStats}>
                        <span className={styles.rate}>{percent(rate)}</span>
                        <span className={styles.rateBar} aria-hidden="true">
                          <span style={{ width: `${rate == null ? 0 : rate}%` }} />
                        </span>
                        <span className={styles.metaText}>
                          {t('adminQuiz.playedSummary', {
                            quizzes: t('adminQuiz.quizCount', { count: Number(question.stats?.quizzes || 0), value: number(question.stats?.quizzes) }),
                            answers: t('adminQuiz.answerCount', { count: Number(question.stats?.answers || 0), value: number(question.stats?.answers) }),
                          })}
                        </span>
                      </span>
                    </button>

                    {isOpen ? (
                      <div id={detailId} className={styles.detail}>
                        <div className={styles.detailStats}>
                          <span>{t('adminQuiz.averageTime', { value: seconds(question.stats?.avg_response_ms) })}</span>
                          <span>{t('adminQuiz.difficulty', { value: t(`adminQuiz.difficulties.${question.difficulty}`) })}</span>
                          {question.source_id ? <span>{t('adminQuiz.bankId', { id: question.source_id })}</span> : null}
                        </div>
                        <ol className={styles.optionList} lang="fr" dir="auto">
                          {question.options.map((option, index) => {
                            const isCorrect = index === Number(question.correct_answer);
                            const share = percents ? percents[index] : null;
                            return (
                              <li key={index} className={`${styles.option}${isCorrect ? ` ${styles.optionCorrect}` : ''}`}>
                                <span className={styles.optionLetter}>{ANSWER_LETTERS[index]}</span>
                                <span className={styles.optionText}>
                                  {option}
                                  {isCorrect ? <strong className={styles.optionTag}>{t('adminQuiz.correctAnswer')}</strong> : null}
                                  {trap === index ? <strong className={styles.trapTag}>{t('adminQuiz.trap')}</strong> : null}
                                </span>
                                <span className={styles.optionShare}>{share == null ? '—' : percent(share)}</span>
                                <span className={styles.optionBar} aria-hidden="true"><span style={{ width: `${share || 0}%` }} /></span>
                              </li>
                            );
                          })}
                        </ol>
                        {question.explanation ? <p className={styles.explanation} lang="fr" dir="auto">{question.explanation}</p> : null}
                        {Object.entries(question.translations || {}).map(([code, version]) => (
                          <div key={code} className={styles.translation} lang={code} dir="auto">
                            <span className={styles.localeBadge}>{code.toUpperCase()}</span>
                            <span>{version.question}</span>
                          </div>
                        ))}
                        <div className={styles.detailActions}>
                          <button
                            type="button"
                            className={question.is_active ? 'btn-secondary' : 'btn-primary'}
                            disabled={busyId === question.id}
                            onClick={() => toggleActive(question)}
                          >
                            {t(question.is_active ? 'adminQuiz.deactivate' : 'adminQuiz.activate')}
                          </button>
                          <p className={styles.muted}>
                            {t(question.source === 'bank' ? 'adminQuiz.bankNote' : 'adminQuiz.adminNote')}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            {visible.length > visibleCount ? (
              <button type="button" className={`btn-secondary ${styles.moreButton}`} onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                {t('adminQuiz.showMore', { count: Math.min(PAGE_SIZE, visible.length - visibleCount) })}
              </button>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
