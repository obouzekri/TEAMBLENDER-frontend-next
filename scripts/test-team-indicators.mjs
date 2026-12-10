import assert from 'node:assert/strict';
import {
  balancePercent, chatPercent, deriveSessionIndicators, deriveTeamIndicators, hasMeasuredIndicator,
} from '../lib/challenges/teamIndicators.js';

assert.equal(balancePercent([5, 5, 5]), 100);
assert.equal(balancePercent([9, 0, 0]), 0);
assert.equal(balancePercent([4]), null);
assert.equal(balancePercent([0, 0]), null);
assert.ok(balancePercent([8, 4, 2]) > 0 && balancePercent([8, 4, 2]) < 100);
assert.equal(chatPercent(10, 2), 100);
assert.equal(chatPercent(5, 2), 50);
assert.equal(chatPercent(3, 0), null);
assert.equal(chatPercent(undefined, 3), null);

const solo = deriveTeamIndicators({ completion: 80, score: 600, scoreMax: 1000, messages: 15, participants: 3 });
assert.equal(solo.cohesion.score, 80);
assert.equal(solo.communication.score, 100);
assert.equal(solo.leadership.score, null);
assert.equal(solo.problemSolving.score, 60);
assert.equal(hasMeasuredIndicator(deriveTeamIndicators({})), false);

const session = deriveSessionIndicators({
  kpis: {
    participation_rate: 100,
    active_participants: 2,
    challenge_insights: [{ completion_rate: 50 }, { completion_rate: 100 }],
    participant_contributions: [{ answer_submissions: 4 }, { answer_submissions: 4 }],
  },
  results: [{ status: 'completed' }, { status: 'abandoned' }],
});
assert.equal(session.leadership.score, 100);
assert.equal(session.cohesion.score, 83);
assert.equal(session.problemSolving.score, 75);
assert.equal(session.communication.score, null);
console.log('team indicators ok');
