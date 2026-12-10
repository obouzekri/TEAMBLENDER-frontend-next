const teamIndicators = {
  title: 'Indicateurs d\'équipe',
  note: 'Indicateurs collectifs, jamais individuels, calculés à partir des chiffres de ce débrief. Un indicateur sans donnée n\'est pas mesuré.',
  sessionNote: 'Indicateurs collectifs calculés à partir des résultats enregistrés de la session : participation, réussite des challenges et répartition des contributions.',
  notMeasured: 'Non mesuré',
  scoreOutOf: '{score}/100',
  cohesion: {
    title: 'Cohésion',
    what: 'Avancer ensemble : taux de réussite du groupe, et équilibre des contributions quand il est connu.',
  },
  communication: {
    title: 'Communication',
    what: 'Activité du chat d\'équipe rapportée au nombre de joueurs (objectif : 5 messages par personne).',
  },
  leadership: {
    title: 'Leadership partagé',
    what: 'Équilibre des contributions : 100 quand chacun a pesé autant, proche de 0 quand une seule personne a tout porté.',
  },
  problemSolving: {
    title: 'Résolution de problèmes',
    what: 'Part de l\'objectif atteinte : score collectif rapporté au maximum, ou taux d\'avancement.',
  },
  scoreSpreadTitle: 'Répartition des points',
  scoreSpreadNote: 'Moyenne du groupe : {average} {unit}. La longueur des barres est proportionnelle au meilleur score.',
  sessionTitle: 'Profil d\'équipe de la session',
  perChallengeTitle: 'Réussite par challenge',
  completionLabel: '{rate}% de réussite · {done}/{attempts} terminés',
};

export default teamIndicators;
