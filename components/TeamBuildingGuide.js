import Link from 'next/link';
import TopNav from './TopNav';
import Footer from './Footer';
import { getLanguageAlternates } from '@/lib/seo';
import { withLocalePath } from '@/lib/i18n/routing';
import { getTeamBuildingGuidesForLocale } from '@/lib/teamBuildingGuides';
import styles from '@/app/team-building/page.module.css';
import { translate } from '@/lib/i18n';
import { getChallengeCatalogPathByKey } from '@/lib/challengeCatalog';

// Section d'un guide long : paragraphes, puis liste éventuelle (un élément peut renvoyer vers la fiche d'un défi).
function GuideSection({ section, locale }) {
  const List = section.ordered ? 'ol' : 'ul';
  return (
    <section>
      <h2>{section.title}</h2>
      {(section.paragraphs || []).map((text) => <p key={text}>{text}</p>)}
      {section.items?.length > 0 && (
        <List>
          {section.items.map(({ title, text, challenge }) => {
            const path = challenge && getChallengeCatalogPathByKey(challenge);
            return (
              <li key={title}>
                <h3>{path ? <Link href={withLocalePath(locale, path)}>{title}</Link> : title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </List>
      )}
      {(section.after || []).map((text) => <p key={text}>{text}</p>)}
    </section>
  );
}

export default function TeamBuildingGuide({ content, locale, pathname }) {
  const url = getLanguageAlternates(pathname)[locale];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: locale,
    isPartOf: { '@id': `${url}#webpage` },
    mainEntity: content.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const relatedGuides = [
    { path: '/team-building', title: content.guide },
    ...getTeamBuildingGuidesForLocale(locale).map(({ slug, title }) => ({ path: `/team-building/${slug}`, title })),
  ].filter(({ path }) => path !== pathname);

  return (
    <>
      <TopNav />
      <main className={`shell ${styles.guide}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
        <nav aria-label={translate(locale, 'landingUi.breadcrumb')}>
          <Link href={withLocalePath(locale, '/')}>{content.home}</Link>
          {' / '}
          {pathname !== '/team-building' && (
            <><Link href={withLocalePath(locale, '/team-building')}>{content.guide}</Link>{' / '}</>
          )}
          <span aria-current="page">{pathname === '/team-building' ? content.guide : content.title}</span>
        </nav>
        <article>
          <header>
            <p className="eyebrow">TeamBlender</p>
            <h1>{content.title}</h1>
            <p className={content.sections ? styles.answer : undefined}>{content.answer}</p>
          </header>
          {content.sections ? content.sections.map((section) => (
            <GuideSection key={section.title} section={section} locale={locale} />
          )) : (
            <>
              <section>
                <h2>{content.formatsTitle}</h2>
                <p>{content.formats}</p>
              </section>
              <section>
                <h2>{content.stepsTitle}</h2>
                <ol>
                  {content.steps.map(({ title, text }) => (
                    <li key={title}><h3>{title}</h3><p>{text}</p></li>
                  ))}
                </ol>
              </section>
              <section>
                <h2>{content.examplesTitle}</h2>
                <p>{content.examples}</p>
              </section>
            </>
          )}
          <section aria-labelledby="team-building-faq">
            <h2 id="team-building-faq">{content.faqTitle}</h2>
            {content.faq.map(({ question, answer }) => (
              <details key={question} className={styles.question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
          <section aria-labelledby="related-guides">
            <h2 id="related-guides">{translate(locale, 'landingUi.exploreMoreTeamBuildingGuides')}</h2>
            <ul>
              {relatedGuides.map(({ path, title }) => (
                <li key={path}><Link href={withLocalePath(locale, path)}>{title}</Link></li>
              ))}
            </ul>
          </section>
          <nav className={styles.actions} aria-label={translate(locale, 'landingUi.nextSteps')}>
            <Link className="btn btn-primary" href={withLocalePath(locale, '/pricing')}>{content.pricing}</Link>
            <Link className="btn btn-secondary" href={withLocalePath(locale, '/contact')}>{content.contact}</Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
