const teamIndicators = {
  title: 'Team indicators',
  note: 'Collective indicators, never individual, computed from the figures in this debrief. An indicator without data is not measured.',
  sessionNote: 'Collective indicators computed from the recorded session results: participation, challenge success and spread of contributions.',
  notMeasured: 'Not measured',
  scoreOutOf: '{score}/100',
  cohesion: {
    title: 'Cohesion',
    what: 'Moving forward together: the group\'s success rate, and the balance of contributions when known.',
  },
  communication: {
    title: 'Communication',
    what: 'Team chat activity relative to the number of players (target: 5 messages per person).',
  },
  leadership: {
    title: 'Shared leadership',
    what: 'Balance of contributions: 100 when everyone weighed in equally, close to 0 when one person carried it all.',
  },
  problemSolving: {
    title: 'Problem solving',
    what: 'Share of the goal reached: team score against the maximum, or progress rate.',
  },
  scoreSpreadTitle: 'Score spread',
  scoreSpreadNote: 'Group average: {average} {unit}. Bar length is relative to the best score.',
  sessionTitle: 'Session team profile',
  perChallengeTitle: 'Success by challenge',
  completionLabel: '{rate}% success · {done}/{attempts} completed',
};

export default teamIndicators;
