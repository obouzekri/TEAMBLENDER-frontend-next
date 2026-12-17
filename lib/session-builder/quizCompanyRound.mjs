// Réglages du quiz dans le Session Builder : temps par question et manche « notre entreprise ».
// Module sans JSX pour être testé par scripts/test-quiz-builder-config.mjs.

export const QUIZ_TIME_CHOICES = [10, 15, 20, 30, 45];
export const QUIZ_DEFAULT_SECONDS = 20;
export const COMPANY_ROUND_MIN = 3;
export const COMPANY_ROUND_MAX = 10;
export const QUESTION_MAX_LENGTH = 200;
export const OPTION_MAX_LENGTH = 90;
export const EXPLANATION_MAX_LENGTH = 240;

export function emptyCompanyQuestion() {
  return { question: '', options: ['', '', '', ''], correct_answer: 0, explanation: '' };
}

export function asCompanyQuestion(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const options = Array.isArray(source.options) ? source.options.slice(0, 4).map((option) => String(option ?? '')) : [];
  while (options.length < 4) options.push('');
  const correct = Number.parseInt(source.correct_answer, 10);
  return {
    question: String(source.question ?? ''),
    options,
    correct_answer: Number.isInteger(correct) && correct >= 0 && correct <= 3 ? correct : 0,
    explanation: String(source.explanation ?? ''),
  };
}

export function isBlankCompanyQuestion(entry) {
  const question = asCompanyQuestion(entry);
  return !question.question.trim() && question.options.every((option) => !option.trim()) && !question.explanation.trim();
}

// '' si la question est jouable, sinon la clé du problème à afficher (builder.quiz.issues.*).
export function companyQuestionIssue(entry) {
  const question = asCompanyQuestion(entry);
  if (!question.question.trim()) return 'missingQuestion';
  const options = question.options.map((option) => option.trim());
  if (options.some((option) => !option)) return 'missingOptions';
  if (new Set(options.map((option) => option.toLowerCase())).size !== 4) return 'duplicateOptions';
  return '';
}

// Config enregistrée : questions vides retirées, textes nettoyés, 10 questions au plus.
export function normalizeCompanyRoundForSave(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const questions = (Array.isArray(source.questions) ? source.questions : [])
    .map(asCompanyQuestion)
    .filter((entry) => !isBlankCompanyQuestion(entry))
    .slice(0, COMPANY_ROUND_MAX)
    .map((entry) => ({
      question: entry.question.trim().slice(0, QUESTION_MAX_LENGTH),
      options: entry.options.map((option) => option.trim().slice(0, OPTION_MAX_LENGTH)),
      correct_answer: entry.correct_answer,
      explanation: entry.explanation.trim().slice(0, EXPLANATION_MAX_LENGTH),
    }));
  return { enabled: source.enabled === true, questions };
}

export function playableCompanyQuestionCount(raw) {
  const round = normalizeCompanyRoundForSave(raw);
  if (!round.enabled) return 0;
  return round.questions.filter((entry) => !companyQuestionIssue(entry)).length;
}

// Clé i18n de l'erreur qui empêche d'enregistrer, ou ''.
export function quizConfigError(config) {
  const round = normalizeCompanyRoundForSave(config?.company_round);
  if (!round.enabled) return '';
  if (round.questions.length < COMPANY_ROUND_MIN) return 'builder.quiz.companyNeedsMore';
  if (round.questions.some((entry) => companyQuestionIssue(entry))) return 'builder.quiz.companyFixQuestions';
  return '';
}

// Durée estimée en minutes : chaque question dure son temps de réponse plus la révélation (10 s).
export function estimateQuizMinutes(totalQuestions, secondsPerQuestion, revealSeconds = 10) {
  const total = Math.max(0, Number(totalQuestions) || 0);
  const seconds = Math.max(0, Number(secondsPerQuestion) || 0);
  return Math.max(1, Math.ceil((total * (seconds + revealSeconds)) / 60));
}
