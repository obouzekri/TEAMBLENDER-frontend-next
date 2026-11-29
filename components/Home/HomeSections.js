import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import styles from './HomeLanding.module.css';

function Arrow() {
  return <ArrowRight className={`rtl-flip ${styles.arrow}`} aria-hidden="true" />;
}

export function HomeHero({ t, hero, children }) {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={`${styles.wrap} ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>{t('landing.kicker')}</p>
          <h1 id="home-hero-title" className={styles.heroTitle}>
            <span className={styles.heroTitleLead}>{t('landing.heroTitleLead')}</span>
            {t('landing.heroTitleRest')}
          </h1>
          <p className={styles.heroLead}>{t('landing.heroDescription')}</p>
          <div className={styles.actions}>
            <Link href={hero.primaryHref} onClick={hero.onPrimaryClick} className={styles.buttonPrimary}>
              <span>{hero.primaryLabel}</span>
              <Arrow />
            </Link>
            <Link href={hero.demoHref} onClick={hero.onDemoClick} className={styles.buttonSecondary}>
              {hero.demoLabel}
            </Link>
          </div>
          <p className={styles.microcopy}>{hero.microcopy}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

const SESSION_STEPS = [
  { minute: 0, key: 'step1' },
  { minute: 2, key: 'step2' },
  { minute: 5, key: 'step3' },
  { minute: 25, key: 'step4' },
];

export function HomeSession({ t }) {
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`} aria-labelledby="home-session-title">
      <div className={styles.wrap}>
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{t('landing.sessionKicker')}</p>
          <h2 id="home-session-title" className={styles.sectionTitle}>{t('landing.sessionTitle')}</h2>
        </div>
        <ol className={styles.timeline}>
          {SESSION_STEPS.map(({ minute, key }) => (
            <li key={key} className={styles.timelineStep}>
              <span className={styles.timelineTime}>{t('landing.stepTime', { value: minute })}</span>
              <h3 className={styles.timelineTitle}>{t(`landing.${key}Title`)}</h3>
              <p className={styles.timelineText}>{t(`landing.${key}Text`)}</p>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{t('landing.sessionNote')}</p>
      </div>
    </section>
  );
}

export function HomeChallenges({ t, challenges, allHref }) {
  return (
    <section className={styles.section} aria-labelledby="home-challenges-title">
      <div className={styles.wrap}>
        <div className={`${styles.sectionHead} ${styles.sectionHeadSplit}`}>
          <div>
            <p className={styles.kicker}>{t('landing.menuKicker')}</p>
            <h2 id="home-challenges-title" className={styles.sectionTitle}>{t('landing.menuTitle')}</h2>
          </div>
          <p className={styles.sectionLead}>{t('landing.menuLead')}</p>
        </div>
        <ul className={styles.menu}>
          {challenges.map((challenge, index) => (
            <li key={challenge.slug}>
              <Link href={challenge.href} className={styles.menuRow}>
                <span className={styles.menuIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.menuName}>{challenge.name}</span>
                <span className={styles.menuText}>{challenge.subtitle}</span>
                {challenge.recommended ? (
                  <span className={styles.menuMeta}>{t('landing.menuRecommended', { value: challenge.recommended })}</span>
                ) : <span />}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <Link href={allHref} className={styles.textLink}>
          <span>{t('landing.menuAll')}</span>
          <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function HomeRoles({ copy }) {
  const roles = [
    { tag: copy.hrTag, title: copy.hrTitle, text: copy.hrDescription },
    { tag: copy.managerTag, title: copy.managerTitle, text: copy.managerDescription },
    { tag: copy.coachTag, title: copy.coachTitle, text: copy.coachDescription },
  ];
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`} aria-labelledby="home-roles-title">
      <div className={styles.wrap}>
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>{copy.audienceEyebrow}</p>
          <h2 id="home-roles-title" className={styles.sectionTitle}>{copy.audienceTitle}</h2>
        </div>
        <div className={styles.roles}>
          {roles.map((role, index) => (
            <article key={role.tag} className={styles.role} data-seat={index + 1}>
              <p className={styles.roleTag}>{role.tag}</p>
              <h3 className={styles.roleTitle}>{role.title}</h3>
              <p className={styles.roleText}>{role.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeOutcomes({ copy, items, privacyHref }) {
  return (
    <section className={styles.section} aria-labelledby="home-outcomes-title">
      <div className={`${styles.wrap} ${styles.split}`}>
        <div className={styles.splitAside}>
          <p className={styles.kicker}>{copy.outcomesEyebrow}</p>
          <h2 id="home-outcomes-title" className={styles.sectionTitle}>{copy.outcomesTitle}</h2>
          <p className={styles.sectionLead}>{copy.outcomesDescription}</p>
          <p className={styles.note}>
            {copy.outcomesPrivacyNote}{' '}
            <Link href={privacyHref} className={styles.inlineLink}>{copy.outcomesPrivacyLinkLabel}</Link>
          </p>
        </div>
        <dl className={styles.outcomes}>
          {items.map((item) => (
            <div key={item.label} className={styles.outcome}>
              <dt>{item.label}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function HomeFaq({ faq, eyebrow, intro, guideHref, guideLabel }) {
  if (!faq?.items?.length) return null;
  return (
    <section className={`${styles.section} ${styles.sectionTinted}`} aria-labelledby="home-faq-title">
      <div className={`${styles.wrap} ${styles.split}`}>
        <div className={styles.splitAside}>
          <p className={styles.kicker}>{eyebrow}</p>
          <h2 id="home-faq-title" className={styles.sectionTitle}>{faq.title}</h2>
          {intro ? <p className={styles.sectionLead}>{intro}</p> : null}
          <Link href={guideHref} className={styles.textLink}>
            <span>{guideLabel}</span>
            <Arrow />
          </Link>
        </div>
        <div className={styles.faqList}>
          {faq.items.map(({ question, answer }) => (
            <details key={question} className={styles.faqItem}>
              <summary>
                <span>{question}</span>
                <Plus className={styles.faqIcon} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFinalCta({ copy, primary, secondary }) {
  return (
    <section className={styles.final} aria-labelledby="home-final-title">
      <div className={`${styles.wrap} ${styles.finalInner}`}>
        <div className={styles.finalCopy}>
          <h2 id="home-final-title" className={styles.finalTitle}>{copy.finalCtaTitle}</h2>
          <p className={styles.finalLead}>{copy.finalCtaDescription}</p>
          <div className={styles.actions}>
            <Link href={primary.href} className={styles.buttonOnInk}>
              <span>{primary.label}</span>
              <Arrow />
            </Link>
            <Link href={secondary.href} onClick={secondary.onClick} className={styles.buttonGhostOnInk}>
              {secondary.label}
            </Link>
          </div>
        </div>
        <svg className={styles.finalMark} viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="30" className={styles.finalMarkTable} />
          {[0, 1, 2, 3, 4].map((index) => {
            const angle = (-90 + index * 72) * (Math.PI / 180);
            return (
              <circle
                key={index}
                cx={60 + 47 * Math.cos(angle)}
                cy={60 + 47 * Math.sin(angle)}
                r="9"
                className={styles.finalMarkSeat}
                data-seat={index + 1}
              />
            );
          })}
        </svg>
      </div>
    </section>
  );
}
