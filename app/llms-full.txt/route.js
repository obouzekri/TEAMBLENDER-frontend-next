import { getPublicSiteOrigin } from '@/lib/siteMetadata';
import { getLanguageAlternates, getPublicSeoLocales } from '@/lib/seo';
import { getLocaleMeta } from '@/lib/i18n/routing';
import { getCatalogChallenges } from '@/lib/challengeCatalog';
import { getTeamBuildingGuidesForLocale, getTeamBuildingGuide } from '@/lib/teamBuildingGuides';
import { HOME_FAQ_BY_LOCALE } from '@/lib/teamBuildingContent';
import { CONTACT_EMAIL } from '@/lib/structuredData';

// Version texte intégral des pages publiques éditoriales (guides, défis, FAQ) pour les moteurs de réponse.
// Mêmes sources que les pages : aucune information propre à ce fichier. Prix et limites : voir la page Tarifs.
export const dynamic = 'force-static';

// Guide long : réponse directe puis sections (paragraphes, liste, paragraphes après la liste).
function longGuideBody(guide) {
  return guide.sections.flatMap((section) => [
    `#### ${section.title}`, '',
    ...(section.paragraphs || []).flatMap((text) => [text, '']),
    ...(section.items || []).map(({ title, text }, index) => `${section.ordered ? `${index + 1}.` : '-'} **${title}**: ${text}`),
    ...(section.items?.length ? [''] : []),
    ...(section.after || []).flatMap((text) => [text, '']),
  ]);
}

function shortGuideBody(guide) {
  return [
    `#### ${guide.formatsTitle}`, '', guide.formats, '',
    `#### ${guide.stepsTitle}`, '', ...guide.steps.map(({ title, text }, index) => `${index + 1}. **${title}**: ${text}`), '',
    `#### ${guide.examplesTitle}`, '', guide.examples, '',
  ];
}

function guideSection(guide, url) {
  return [
    `### ${guide.title}`, `Source: ${url}`, '', guide.answer, '',
    ...(guide.sections ? longGuideBody(guide) : shortGuideBody(guide)),
    `#### ${guide.faqTitle}`, '', ...guide.faq.flatMap(({ question, answer }) => [`**${question}**`, answer, '']),
  ];
}

function challengeSection(challenge, url) {
  const { min, recommended, max } = challenge.participants;
  const players = [min && `min ${min}`, recommended && `recommended ${recommended}`, max && `max ${max}`].filter(Boolean).join(', ');
  return [
    `### ${challenge.name}`, `Source: ${url}`, '',
    ...[challenge.intro, challenge.objective].filter(Boolean).flatMap((text) => [text, '']),
    ...(players ? [`Participants: ${players}`, ''] : []),
    ...(challenge.participantRules.length ? ['Rules:', ...challenge.participantRules.map((rule) => `- ${rule}`), ''] : []),
  ];
}

export function GET() {
  const origin = getPublicSiteOrigin();
  const sections = ['# TeamBlender (full text)', '',
    'Full text of the public editorial pages. For prices and plan limits the Pricing page is the only reference.',
    `Contact: ${CONTACT_EMAIL}`, ''];
  for (const locale of getPublicSeoLocales()) {
    sections.push(`## ${getLocaleMeta(locale).name}`, '');
    const faq = HOME_FAQ_BY_LOCALE[locale];
    if (faq?.items?.length) {
      sections.push('### FAQ', '', ...faq.items.flatMap(({ question, answer }) => [`**${question}**`, answer, '']));
    }
    for (const { slug } of getTeamBuildingGuidesForLocale(locale)) {
      const path = `/team-building/${slug}`;
      sections.push(...guideSection(getTeamBuildingGuide(slug, locale), getLanguageAlternates(path)[locale]));
    }
    for (const challenge of getCatalogChallenges(locale)) {
      sections.push(...challengeSection(challenge, getLanguageAlternates(challenge.path)[locale]));
    }
  }
  sections.push(`Sitemap: ${origin}/sitemap.xml`, '');
  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
