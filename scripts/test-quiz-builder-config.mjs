import assert from 'node:assert/strict';
import {
  COMPANY_ROUND_MAX,
  companyQuestionIssue,
  estimateQuizMinutes,
  normalizeCompanyRoundForSave,
  playableCompanyQuestionCount,
  quizConfigError,
} from '../lib/session-builder/quizCompanyRound.mjs';

const complete = (overrides = {}) => ({
  question: 'En quelle année avons-nous ouvert Casablanca ?',
  options: ['2015', '2017', '2019', '2021'],
  correct_answer: 2,
  explanation: '',
  ...overrides,
});
const blank = { question: '', options: ['', '', '', ''], correct_answer: 0, explanation: '' };

// Une manche désactivée n'empêche jamais d'enregistrer, même incomplète.
assert.equal(quizConfigError({ company_round: { enabled: false, questions: [blank] } }), '');
assert.equal(quizConfigError({}), '');

// Activée : 3 questions complètes minimum ; les questions vides ne comptent pas.
assert.equal(quizConfigError({ company_round: { enabled: true, questions: [blank, blank, blank] } }), 'builder.quiz.companyNeedsMore');
assert.equal(quizConfigError({ company_round: { enabled: true, questions: [complete(), complete(), blank] } }), 'builder.quiz.companyNeedsMore');
assert.equal(quizConfigError({ company_round: { enabled: true, questions: [complete(), complete(), complete({ options: ['a', 'b', '', 'd'] })] } }), 'builder.quiz.companyFixQuestions');
assert.equal(quizConfigError({ company_round: { enabled: true, questions: [complete(), complete(), complete(), blank] } }), '');

assert.equal(companyQuestionIssue(complete({ question: '  ' })), 'missingQuestion');
assert.equal(companyQuestionIssue(complete({ options: ['Oui', 'oui ', 'Non', 'Peut-être'] })), 'duplicateOptions');
assert.equal(companyQuestionIssue(complete()), '');

// Enregistrement : textes nettoyés, vides retirés, 10 questions au plus.
const saved = normalizeCompanyRoundForSave({
  enabled: true,
  questions: [complete({ question: '  Qui a fondé l’agence ?  ', options: [' A ', 'B', 'C', 'D'] }), blank, ...Array.from({ length: 12 }, () => complete())],
});
assert.equal(saved.enabled, true);
assert.equal(saved.questions.length, COMPANY_ROUND_MAX);
assert.equal(saved.questions[0].question, 'Qui a fondé l’agence ?');
assert.deepEqual(saved.questions[0].options, ['A', 'B', 'C', 'D']);

assert.equal(playableCompanyQuestionCount({ enabled: true, questions: [complete(), complete({ question: '' }), blank] }), 1);
assert.equal(playableCompanyQuestionCount({ enabled: false, questions: [complete(), complete(), complete()] }), 0);

// 12 questions de 20 s avec 10 s de révélation : 6 minutes.
assert.equal(estimateQuizMinutes(12, 20), 6);
assert.equal(estimateQuizMinutes(1, 10), 1);

console.log('TEST_QUIZ_BUILDER_CONFIG_OK');
