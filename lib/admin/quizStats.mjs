// Onglet Quiz de l'admin : filtres, tri et signalements des questions à partir de
// GET /api/quiz/admin/questions/stats. Module sans JSX, testé par scripts/test-admin-quiz-stats.mjs.

// En dessous de ce nombre de réponses, le taux de réussite n'est pas assez fiable pour signaler une question.
export const MIN_ANSWERS_FOR_FLAG = 8;
export const HARD_THRESHOLD = 25;
export const EASY_THRESHOLD = 90;

// 'hard', 'easy', 'unplayed' ou ''.
export function questionFlag(question) {
  const stats = question?.stats || {};
  const answers = Number(stats.answers || 0);
  if (answers === 0) return 'unplayed';
  if (answers < MIN_ANSWERS_FOR_FLAG || stats.success_rate == null) return '';
  if (stats.success_rate < HARD_THRESHOLD) return 'hard';
  if (stats.success_rate > EASY_THRESHOLD) return 'easy';
  return '';
}

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function searchableText(question) {
  const translations = Object.values(question?.translations || {}).map((version) => version?.question || '');
  return normalizeText([question?.question, question?.source_id, ...(question?.options || []), ...translations].join(' '));
}

// filters : { search, category, locale ('', 'fr-only' ou une langue), status ('', 'active', 'inactive'), flag, source }
export function filterQuestions(questions, filters = {}) {
  const search = normalizeText(filters.search);
  return (Array.isArray(questions) ? questions : []).filter((question) => {
    if (filters.category && (question.category?.slug || '') !== filters.category) return false;
    if (filters.status === 'active' && !question.is_active) return false;
    if (filters.status === 'inactive' && question.is_active) return false;
    if (filters.source && question.source !== filters.source) return false;
    const locales = Array.isArray(question.locales) ? question.locales : ['fr'];
    if (filters.locale === 'fr-only' && locales.length > 1) return false;
    if (filters.locale && filters.locale !== 'fr-only' && !locales.includes(filters.locale)) return false;
    if (filters.flag && questionFlag(question) !== filters.flag) return false;
    if (search && !searchableText(question).includes(search)) return false;
    return true;
  });
}

const SORTERS = {
  // Les moins réussies d'abord ; les questions jamais jouées à la fin.
  success_asc: (a, b) => rateOr(a, Infinity) - rateOr(b, Infinity),
  success_desc: (a, b) => rateOr(b, -Infinity) - rateOr(a, -Infinity),
  played_desc: (a, b) => Number(b.stats?.quizzes || 0) - Number(a.stats?.quizzes || 0),
  recent: (a, b) => Number(b.id) - Number(a.id),
};

function rateOr(question, fallback) {
  const rate = question?.stats?.success_rate;
  return rate == null ? fallback : rate;
}

export function sortQuestions(questions, sortKey = 'success_asc') {
  const sorter = SORTERS[sortKey] || SORTERS.success_asc;
  return [...questions].sort((a, b) => sorter(a, b) || Number(a.id) - Number(b.id));
}

// Chiffres clés : questions actives, jouables par langue, réponses et taux de réussite global.
export function summarizeQuestions(questions) {
  const list = Array.isArray(questions) ? questions : [];
  const active = list.filter((question) => question.is_active);
  const byLocale = { fr: 0, en: 0, ar: 0 };
  for (const question of active) {
    for (const locale of question.locales || ['fr']) {
      if (locale in byLocale) byLocale[locale] += 1;
    }
  }
  const answers = list.reduce((sum, question) => sum + Number(question.stats?.answers || 0), 0);
  const correct = list.reduce((sum, question) => sum + Number(question.stats?.correct || 0), 0);
  return {
    total: list.length,
    active: active.length,
    byLocale,
    answers,
    successRate: answers > 0 ? Math.round((correct / answers) * 100) : null,
    hard: list.filter((question) => questionFlag(question) === 'hard').length,
    easy: list.filter((question) => questionFlag(question) === 'easy').length,
    unplayed: active.filter((question) => questionFlag(question) === 'unplayed').length,
  };
}

// Part de chaque réponse (index stocké) en pourcentage entier ; null si personne n'a répondu.
export function distributionPercents(question) {
  const distribution = Array.isArray(question?.stats?.distribution) ? question.stats.distribution : [0, 0, 0, 0];
  const total = distribution.reduce((sum, value) => sum + Number(value || 0), 0);
  if (!total) return null;
  return distribution.map((value) => Math.round((Number(value || 0) / total) * 100));
}

// Réponse fausse la plus choisie (index stocké) quand elle attire au moins un tiers des réponses.
export function topWrongAnswer(question) {
  const percents = distributionPercents(question);
  if (!percents) return null;
  let best = null;
  percents.forEach((percent, index) => {
    if (index === Number(question.correct_answer)) return;
    if (best === null || percent > percents[best]) best = index;
  });
  return best !== null && percents[best] >= 33 ? best : null;
}
