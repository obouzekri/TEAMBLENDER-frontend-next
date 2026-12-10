// Team indicators shown in the debriefs. They are collective, never individual, and only built
// from numbers the debrief already has: an indicator without its inputs is "not measured" (null),
// never a made-up value.
export const TEAM_INDICATOR_KEYS = ['cohesion', 'communication', 'leadership', 'problemSolving'];

// Chat messages per player that count as "fully communicating".
export const MESSAGES_PER_PLAYER_TARGET = 5;

function finite(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export function clampPercent(value) {
  const number = finite(value);
  return number === null ? null : Math.max(0, Math.min(100, Math.round(number)));
}

function average(values) {
  const kept = values.filter((value) => value !== null);
  return kept.length ? Math.round(kept.reduce((sum, value) => sum + value, 0) / kept.length) : null;
}

// 100 when everyone contributed the same, towards 0 when one person did everything (1 - Gini).
export function balancePercent(contributions) {
  const values = (Array.isArray(contributions) ? contributions : [])
    .map(finite)
    .filter((value) => value !== null && value >= 0);
  const total = values.reduce((sum, value) => sum + value, 0);
  if (values.length < 2 || total <= 0) return null;
  let spread = 0;
  for (const a of values) for (const b of values) spread += Math.abs(a - b);
  const gini = spread / (2 * values.length * total);
  // Gini tops out at (n-1)/n, so rescale to reach 0 for a single contributor.
  const maxGini = (values.length - 1) / values.length;
  return clampPercent(100 * (1 - gini / maxGini));
}

export function chatPercent(messages, participants) {
  const count = finite(messages);
  const players = finite(participants);
  if (count === null || players === null || players <= 0) return null;
  return clampPercent((count / (players * MESSAGES_PER_PLAYER_TARGET)) * 100);
}

// facts: { completion (0-100), score, scoreMax, messages, participants, contributions: number[] }
export function deriveTeamIndicators(facts = {}) {
  const completion = clampPercent(facts.completion);
  const scoreMax = finite(facts.scoreMax);
  const score = finite(facts.score);
  const outcome = scoreMax && scoreMax > 0 && score !== null
    ? clampPercent((score / scoreMax) * 100)
    : completion;
  const balance = balancePercent(facts.contributions);
  return {
    cohesion: { score: average([completion, balance]) },
    communication: { score: chatPercent(facts.messages, facts.participants) },
    leadership: { score: balance },
    problemSolving: { score: outcome },
  };
}

export function hasMeasuredIndicator(indicators) {
  return TEAM_INDICATOR_KEYS.some((key) => Number.isFinite(indicators?.[key]?.score));
}

// Whole-session indicators from the stored results (/challenge-results/.../kpis and /results).
export function deriveSessionIndicators({ kpis = {}, results = [], participationRate = null } = {}) {
  const insights = Array.isArray(kpis.challenge_insights) ? kpis.challenge_insights : [];
  const contributions = Array.isArray(kpis.participant_contributions) ? kpis.participant_contributions : [];
  const rows = Array.isArray(results) ? results : [];
  const participation = clampPercent(kpis.participation_rate ?? participationRate);
  const completionShare = rows.length
    ? clampPercent((rows.filter((row) => row.status === 'completed').length / rows.length) * 100)
    : null;
  const completionRates = insights.map((insight) => clampPercent(insight.completion_rate));
  const balance = balancePercent(contributions.map((item) => finite(item.answer_submissions) ?? finite(item.attempts)));
  const messages = rows.map((row) => finite(row.data?.message_count ?? row.data?.summary?.message_count));
  const hasMessages = messages.some((value) => value !== null);
  const players = finite(kpis.active_participants) ?? new Set(rows.map((row) => row.participant_id)).size;
  return {
    cohesion: { score: average([participation, completionShare, balance]) },
    communication: {
      score: hasMessages ? chatPercent(messages.reduce((sum, value) => sum + (value || 0), 0), players) : null,
    },
    leadership: { score: balance },
    problemSolving: { score: average(completionRates) },
  };
}

// Players known to the room (any engine): the realtime layer keeps `participants_status` up to date.
export function countRoomParticipants(state) {
  const status = state?.participants_status;
  const listed = Array.isArray(status?.participants) ? status.participants.length : 0;
  return listed || finite(status?.connected_count) || null;
}

// Indicators from a challenge's `state.summary` (completion, score, messages) plus engine specifics.
export function deriveSummaryIndicators(state, summary, extra = {}) {
  if (!summary) return null;
  return deriveTeamIndicators({
    completion: summary.completion_percent,
    score: summary.collective_score,
    scoreMax: summary.collective_score_max,
    messages: summary.message_count,
    participants: countRoomParticipants(state),
    ...extra,
  });
}
