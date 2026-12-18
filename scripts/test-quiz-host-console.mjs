import assert from 'node:assert/strict';
import { buildHostDistribution, hostAnswerKeyFor } from '../lib/challenges/quizHostConsole.mjs';

const participants = [
  { participant_id: '1', display_name: 'Amina' },
  { participant_id: '2', display_name: 'Karim' },
  { participant_id: '3', display_name: 'Lina' },
  { participant_id: '4', display_name: 'Youssef' },
];

// Répartition : comptes, pourcentages et prénoms par réponse, les plus rapides d'abord.
const live = {
  2: { selected_option: 1, response_time_ms: 5200 },
  1: { selected_option: 1, response_time_ms: 2100 },
  3: { selected_option: 3, response_time_ms: 3000 },
};
const distribution = buildHostDistribution({ liveAnswers: live, participants });
assert.equal(distribution.total, 4);
assert.equal(distribution.answered, 3);
assert.deepEqual(distribution.options.map((option) => option.count), [0, 2, 0, 1]);
assert.deepEqual(distribution.options.map((option) => option.percent), [0, 67, 0, 33]);
assert.deepEqual(distribution.options[1].names, ['Amina', 'Karim']);
assert.deepEqual(distribution.answers.map((answer) => answer.display_name), ['Amina', 'Lina', 'Karim']);

// Ancien format (index seul), réponses hors limites ignorées, aucune réponse.
const legacy = buildHostDistribution({ liveAnswers: { 1: 2, 2: 9, 3: 'x' }, participants });
assert.deepEqual(legacy.options.map((option) => option.count), [0, 0, 1, 0]);
assert.equal(legacy.answered, 1);
const empty = buildHostDistribution({ liveAnswers: null, participants: [] });
assert.equal(empty.answered, 0);
assert.equal(empty.total, 0);
assert.deepEqual(empty.options.map((option) => option.percent), [0, 0, 0, 0]);

// La fiche ne s'affiche que pour la question en cours.
const quiz = { current_question: { id: 12 }, host_answer_key: { question_id: 12, correct_choice_index: 2, explanation: '  Rabat.  ' } };
assert.deepEqual(hostAnswerKeyFor(quiz), { correctChoiceIndex: 2, explanation: 'Rabat.' });
assert.equal(hostAnswerKeyFor({ ...quiz, current_question: { id: 13 } }), null);
assert.equal(hostAnswerKeyFor({ current_question: { id: 12 }, host_answer_key: null }), null);
assert.equal(hostAnswerKeyFor({ host_answer_key: quiz.host_answer_key }), null);
assert.equal(hostAnswerKeyFor({ current_question: { id: 'q1' }, host_answer_key: { question_id: 'q1', correct_choice_index: 0 } }).correctChoiceIndex, 0);

console.log('TEST_QUIZ_HOST_CONSOLE_OK');
