import './globals.css';
import { Familjen_Grotesk, IBM_Plex_Sans_Arabic } from 'next/font/google';
import TrackingConsentGate from '@/components/TrackingConsentGate';
import ExternalNotificationGuard from '@/components/ExternalNotificationGuard';
import ThemeController from '@/components/ThemeController';
import DisplayPreferencesController from '@/components/DisplayPreferencesController';
import PlanLimitDialog from '@/components/PlanLimitDialog';
import { I18nProvider } from '@/lib/i18n/I18nProvider';
import { getPublicSiteOrigin } from '@/lib/siteMetadata';
import { buildPageMetadata } from '@/lib/seo';
import { getLocaleMeta } from '@/lib/i18n/routing';
import { getSeoRequest } from '@/lib/seoRequest';
import PublicStructuredData from '@/components/PublicStructuredData';
import PlausibleAnalytics from '@/components/PlausibleAnalytics';
import { translate } from '@/lib/i18n';

const siteOrigin = getPublicSiteOrigin();

// Police des pages en arabe : déclarée partout, mais utilisée (donc téléchargée) seulement
// sous <html lang="ar"> (voir 22-rtl.css).
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-arabic',
});

// Police d'affichage de la page d'accueil (titres) : utilisée seulement par HomeLanding.module.css.
const displayFont = Familjen_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-home-display',
});

export async function generateMetadata() {
  const { pathname, locale } = await getSeoRequest();
  return {
    metadataBase: new URL(siteOrigin),
    title: { default: 'TeamBlender', template: '%s | TeamBlender' },
    icons: { icon: '/icon.svg' },
    ...buildPageMetadata(pathname, locale),
  };
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export default async function RootLayout({ children }) {
  const { pathname, locale } = await getSeoRequest();

  return (
    <html lang={locale} dir={getLocaleMeta(locale).dir} className={`${arabicFont.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              try {
                const storedTheme = localStorage.getItem('tb_theme');
                const preference = ['light', 'dark', 'system'].includes(storedTheme) ? storedTheme : 'system';
                const resolvedTheme = preference === 'system'
                  ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                  : preference;
                document.documentElement.dataset.theme = resolvedTheme;
                document.documentElement.dataset.themePreference = preference;
              } catch (error) {
                console.error('Unable to read theme preference', error);
                document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                document.documentElement.dataset.themePreference = 'system';
              }
            })();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <PublicStructuredData pathname={pathname} locale={locale} />
        <PlausibleAnalytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.body.dataset.theme = document.documentElement.dataset.theme || 'light';`,
          }}
        />
        <ThemeController />
        <ExternalNotificationGuard />
        <I18nProvider initialLocale={locale}>
          <DisplayPreferencesController />
          <a className="skip-to-content" href="#main-content">
            {translate(locale, 'shell.skipToMainContent')}
          </a>
          <div id="main-content" className="skip-to-content-target" tabIndex={-1}>
            <TrackingConsentGate>{children}</TrackingConsentGate>
          </div>
          <PlanLimitDialog />
        </I18nProvider>
      </body>
    </html>
  );
}
