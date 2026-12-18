// Console de l'animateur du quiz : répartition des réponses en direct, à partir de
// live_answers_by_participant (positions affichées), que le serveur n'envoie qu'à l'animateur.

function readChoice(entry) {
  const raw = entry && typeof entry === 'object' ? entry.selected_option : entry;
  const value = Number(raw);
  return Number.isInteger(value) ? value : null;
}

function readTime(entry) {
  const value = Number(entry && typeof entry === 'object' ? entry.response_time_ms : NaN);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function buildHostDistribution({ liveAnswers = {}, participants = [], optionCount = 4 } = {}) {
  const count = Math.max(0, Math.min(4, Number(optionCount) || 0));
  const names = new Map((Array.isArray(participants) ? participants : [])
    .filter((person) => person?.participant_id)
    .map((person) => [String(person.participant_id), String(person.display_name || '')]));
  const answers = Object.entries(liveAnswers && typeof liveAnswers === 'object' ? liveAnswers : {})
    .map(([participantId, entry]) => ({
      participant_id: String(participantId),
      display_name: names.get(String(participantId)) || String(participantId),
      choice: readChoice(entry),
      response_time_ms: readTime(entry),
    }))
    .filter((answer) => answer.choice !== null && answer.choice >= 0 && answer.choice < count)
    .sort((a, b) => (a.response_time_ms ?? Infinity) - (b.response_time_ms ?? Infinity));
  const answered = answers.length;
  const options = Array.from({ length: count }, (_, index) => {
    const picked = answers.filter((answer) => answer.choice === index);
    return {
      index,
      count: picked.length,
      percent: answered > 0 ? Math.round((picked.length / answered) * 100) : 0,
      names: picked.map((answer) => answer.display_name),
    };
  });
  return {
    total: Math.max(names.size, answered),
    answered,
    options,
    answers,
  };
}

// La fiche (bonne réponse, explication) ne vaut que pour la question affichée.
export function hostAnswerKeyFor(quiz) {
  const key = quiz?.host_answer_key;
  const questionId = quiz?.current_question?.id;
  if (!key || questionId == null || String(key.question_id) !== String(questionId)) return null;
  const index = Number(key.correct_choice_index);
  return {
    correctChoiceIndex: Number.isInteger(index) ? index : null,
    explanation: typeof key.explanation === 'string' ? key.explanation.trim() : '',
  };
}
