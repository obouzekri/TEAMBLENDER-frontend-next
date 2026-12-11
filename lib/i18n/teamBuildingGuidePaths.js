// Guides longs (/team-building/<slug>) dont le texte vit dans les dictionnaires (zone `teamBuildingGuides`).
// `slug` : segment interne (dossier app/team-building/[slug]) et URL française ; `key` : clé dans le dictionnaire ;
// `paths` : segment traduit par langue.
export const TEAM_BUILDING_LONG_GUIDES = [
  { slug: 'idees-a-distance', key: 'remoteIdeas', paths: { en: 'remote-ideas' } },
  { slug: 'brise-glace-reunion', key: 'meetingIcebreakers', paths: { en: 'meeting-icebreakers' } },
  { slug: 'gratuit', key: 'free', paths: { en: 'free' } },
  { slug: 'seminaire', key: 'offsite', paths: { en: 'company-offsite' } },
  { slug: 'moment-court', key: 'shortSession', paths: { en: 'short-session' } },
];

// Entrées de LOCALIZED_PATHS (lib/i18n/routing.js).
export function getTeamBuildingLongGuideLocalizedPaths() {
  return Object.fromEntries(TEAM_BUILDING_LONG_GUIDES
    .map(({ slug, paths }) => [`/team-building/${slug}`, Object.fromEntries(Object.entries(paths)
      .filter(([, path]) => path !== slug)
      .map(([locale, path]) => [locale, `/team-building/${path}`]))])
    .filter(([, paths]) => Object.keys(paths).length));
}
