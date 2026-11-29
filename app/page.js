"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import TopNav from '@/components/TopNav';
import Footer from '@/components/Footer';
import LandingPreviewModal from '@/components/Landing/LandingPreviewModal';
import LandingStickyCta from '@/components/Landing/LandingStickyCta';
import HomeTeamTable from '@/components/Home/HomeTeamTable';
import {
  HomeChallenges,
  HomeFaq,
  HomeFinalCta,
  HomeHero,
  HomeOutcomes,
  HomeRoles,
  HomeSession,
} from '@/components/Home/HomeSections';
import styles from '@/components/Home/HomeLanding.module.css';
import useI18n from '@/lib/i18n/useI18n';
import { getLandingStatic } from '@/lib/landing/landingContent';
import { getCatalogChallenges } from '@/lib/challengeCatalog';
import { CHALLENGE_CATALOG_BASE_PATH } from '@/lib/i18n/challengeCatalogPaths';
import { HOME_FAQ_BY_LOCALE } from '@/lib/teamBuildingContent';
import useLandingCtaTracking from '@/lib/landing/useLandingCtaTracking';
import useStickyCtaVisibility from '@/lib/landing/useStickyCtaVisibility';
import useBodyScrollLock from '@/lib/useBodyScrollLock';

// Défis mis en avant sur l'accueil : un par grande famille (coordination, énigmes, priorisation, brise-glace, idéation).
const FEATURED_CHALLENGES = [
  'puzzle-collaboratif-copuzzle',
  'escape-game-salle-secrete',
  'mission-critique',
  'vrai-ou-bluff-pari-sur-moi',
  'lab-innovation',
];

export default function HomePage() {
  const { locale, t, withLocalePath } = useI18n();
  const landingStatic = useMemo(() => getLandingStatic(locale), [locale]);
  const copy = landingStatic.fallback;
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
  const heroSentinelRef = useRef(null);

  const signupHref = withLocalePath('/signup');
  const { handlePrimaryCtaClick, handleDemoCtaClick, handleFinalSecondaryCtaClick } = useLandingCtaTracking({
    landingStatic,
    heroCtaPrimary: {},
    finalCtaSecondary: {},
  });

  const catalog = getCatalogChallenges(locale);
  const featured = FEATURED_CHALLENGES
    .map((slug) => catalog.find((challenge) => challenge.slug === slug))
    .filter(Boolean);
  const challenges = (featured.length ? featured : catalog.slice(0, FEATURED_CHALLENGES.length)).map((challenge) => ({
    slug: challenge.slug,
    name: challenge.name,
    subtitle: challenge.subtitle || challenge.objective,
    recommended: challenge.participants?.recommended || '',
    href: withLocalePath(challenge.path),
  }));

  const showStickyCta = useStickyCtaVisibility(heroSentinelRef);
  useBodyScrollLock(isPreviewExpanded);

  useEffect(() => {
    if (!isPreviewExpanded) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsPreviewExpanded(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPreviewExpanded]);

  return (
    <>
      <TopNav />
      <main className={styles.home}>
        <HomeHero
          t={t}
          hero={{
            primaryHref: signupHref,
            primaryLabel: copy.heroPrimaryLabel,
            onPrimaryClick: handlePrimaryCtaClick,
            demoHref: withLocalePath('/demo'),
            demoLabel: copy.heroDemoLabel,
            onDemoClick: handleDemoCtaClick,
            microcopy: copy.heroMicrocopy,
          }}
        >
          <HomeTeamTable t={t} locale={locale} onOpenPreview={() => setIsPreviewExpanded(true)} />
        </HomeHero>

        <div ref={heroSentinelRef} aria-hidden="true" />

        <HomeSession t={t} />

        <HomeChallenges
          t={t}
          challenges={challenges}
          allHref={withLocalePath(CHALLENGE_CATALOG_BASE_PATH)}
        />

        <HomeRoles copy={copy} />

        <HomeOutcomes
          copy={copy}
          items={landingStatic.postSessionOutcomes || []}
          privacyHref={withLocalePath('/confidentialite')}
        />

        <HomeFaq
          faq={HOME_FAQ_BY_LOCALE[locale]}
          eyebrow={copy.faqEyebrow}
          intro={copy.faqIntro}
          guideHref={withLocalePath('/team-building')}
          guideLabel={t('landingUi.readTheTeamBuildingGuide')}
        />

        <HomeFinalCta
          copy={copy}
          primary={{ href: signupHref, label: copy.finalPrimaryLabel }}
          secondary={{
            href: withLocalePath('/contact'),
            label: copy.finalSecondaryLabel,
            onClick: handleFinalSecondaryCtaClick,
          }}
        />

        <LandingPreviewModal
          locale={locale}
          isOpen={isPreviewExpanded}
          onClose={() => setIsPreviewExpanded(false)}
          fallback={copy}
        />

        <LandingStickyCta
          locale={locale}
          isVisible={showStickyCta}
          heroPrimaryHref={signupHref}
          onPrimaryCtaClick={handlePrimaryCtaClick}
        />
      </main>
      <Footer />
    </>
  );
}
