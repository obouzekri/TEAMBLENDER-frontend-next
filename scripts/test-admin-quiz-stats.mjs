import assert from 'node:assert/strict';
import {
  distributionPercents,
  filterQuestions,
  questionFlag,
  sortQuestions,
  summarizeQuestions,
  topWrongAnswer,
} from '../lib/admin/quizStats.mjs';

const question = (id, overrides = {}, stats = {}) => ({
  id,
  question: `Question ${id}`,
  options: ['A', 'B', 'C', 'D'],
  correct_answer: 0,
  translations: {},
  locales: ['fr'],
  source: 'bank',
  source_id: `q${id}`,
  category: { slug: 'sport', label: 'Sport' },
  is_active: true,
  ...overrides,
  stats: { quizzes: 0, answers: 0, correct: 0, success_rate: null, distribution: [0, 0, 0, 0], ...stats },
});

const hard = question(1, {}, { quizzes: 5, answers: 10, correct: 2, success_rate: 20, distribution: [2, 6, 1, 1] });
const easy = question(2, { locales: ['fr', 'en', 'ar'], translations: { en: { question: 'Which stadium?' } } }, { quizzes: 6, answers: 12, correct: 12, success_rate: 100, distribution: [12, 0, 0, 0] });
const fewAnswers = question(3, { category: { slug: 'cuisine', label: 'Cuisine' } }, { quizzes: 2, answers: 4, correct: 0, success_rate: 0, distribution: [0, 2, 2, 0] });
const unplayed = question(4, { question: 'Où se trouve Chefchaouen ?', locales: ['fr', 'en'] });
const inactive = question(5, { is_active: false, source: 'admin' }, { quizzes: 1, answers: 9, correct: 5, success_rate: 56, distribution: [5, 4, 0, 0] });
const all = [hard, easy, fewAnswers, unplayed, inactive];

// Signalements : au moins 8 réponses avant de juger une question trop dure ou trop facile.
assert.equal(questionFlag(hard), 'hard');
assert.equal(questionFlag(easy), 'easy');
assert.equal(questionFlag(fewAnswers), '');
assert.equal(questionFlag(unplayed), 'unplayed');
assert.equal(questionFlag(inactive), '');

// Filtres.
assert.deepEqual(filterQuestions(all, { flag: 'hard' }).map((q) => q.id), [1]);
assert.deepEqual(filterQuestions(all, { category: 'cuisine' }).map((q) => q.id), [3]);
assert.deepEqual(filterQuestions(all, { status: 'inactive' }).map((q) => q.id), [5]);
assert.deepEqual(filterQuestions(all, { locale: 'en' }).map((q) => q.id), [2, 4]);
assert.deepEqual(filterQuestions(all, { locale: 'fr-only' }).map((q) => q.id), [1, 3, 5]);
assert.deepEqual(filterQuestions(all, { source: 'admin' }).map((q) => q.id), [5]);
// Recherche sans accents, dans les traductions et les identifiants.
assert.deepEqual(filterQuestions(all, { search: 'chefchaouen' }).map((q) => q.id), [4]);
assert.deepEqual(filterQuestions(all, { search: 'OU SE' }).map((q) => q.id), [4]);
assert.deepEqual(filterQuestions(all, { search: 'stadium' }).map((q) => q.id), [2]);
assert.deepEqual(filterQuestions(all, { search: 'q3' }).map((q) => q.id), [3]);

// Tri : les moins réussies d'abord, jamais jouées à la fin.
assert.deepEqual(sortQuestions(all, 'success_asc').map((q) => q.id), [3, 1, 5, 2, 4]);
assert.deepEqual(sortQuestions(all, 'success_desc').map((q) => q.id), [2, 5, 1, 3, 4]);
assert.deepEqual(sortQuestions(all, 'played_desc').map((q) => q.id), [2, 1, 3, 5, 4]);

// Chiffres clés.
const summary = summarizeQuestions(all);
assert.equal(summary.total, 5);
assert.equal(summary.active, 4);
assert.deepEqual(summary.byLocale, { fr: 4, en: 2, ar: 1 });
assert.equal(summary.answers, 35);
assert.equal(summary.successRate, Math.round((19 / 35) * 100));
assert.equal(summary.hard, 1);
assert.equal(summary.easy, 1);
assert.equal(summary.unplayed, 1);

// Répartition et piège principal.
assert.deepEqual(distributionPercents(hard), [20, 60, 10, 10]);
assert.equal(topWrongAnswer(hard), 1);
assert.equal(topWrongAnswer(easy), null);
assert.equal(distributionPercents(unplayed), null);

console.log('TEST_ADMIN_QUIZ_STATS_OK');
