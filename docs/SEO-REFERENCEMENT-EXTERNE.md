# Référencement externe de TeamBlender (backlinks, annuaires, citations IA)

Objectif : créer des profils et mentions cohérents (même nom, même description, lien vers https://www.teamblender.io). Ne rien publier de non vérifié : pas de clients, avis ni chiffres inventés (cf. règles de rédaction du projet).

## 1. Annuaires logiciels (inscription gratuite)
- G2 (une soumission couvre aussi Capterra, GetApp, Software Advice) : https://sell.g2.com
- SaaSHub, AlternativeTo, Product Hunt, Crunchbase (fiche entreprise), SourceForge, StackShare
- GoodFirms, Crozdesk, SoftwareSuggest, SaaSworthy (fiche de base gratuite)
- TrustRadius : plus tard (exige une base de clients existante)

## 2. Profils de marque (alimentent `sameAs` dans `lib/structuredData.js` une fois créés)
- LinkedIn (déjà présent), YouTube (vidéos promo), Crunchbase, Product Hunt
- Ajouter chaque URL à `sameAs` seulement quand le profil existe.

## 3. Listes « meilleurs outils de team building » à contacter (relation presse / éditeurs)
Guideflow, ClickUp blog, Halftime, Tycoonstory, Gitnux, Worldmetrics, StartupEditor : pas de formulaire public identifié, contacter les rédactions avec la page /demo et le catalogue de défis.

## 4. Sources très citées par les moteurs IA
Reddit (r/remotework, r/humanresources), Wikipedia (non applicable avant notoriété), LinkedIn (articles), Medium/dev.to, pages « alternatives à » (Confetti, Donut, Kahoot, Gather…).

## 5. Marché francophone (à vérifier avant inscription)
Communautés RH (réseaux d'anciens, Welcome to the Jungle contenus entreprise), annuaires de la French Tech, incubateur ou écosystème local, presse RH (ex. Focus RH, Parlons RH). Aucun annuaire francophone spécialisé n'a été confirmé dans la recherche.

## 6. Suivi
Google Search Console + Bing Webmaster (Bing déjà vérifié par `public/BingSiteAuth.xml`) : soumettre `/sitemap.xml`, suivre indexation et requêtes.
