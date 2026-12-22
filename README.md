# TeamBlender Frontend Next.js

Frontend cible du produit TeamBlender (migration depuis le legacy).

## Administration : textes et facturation

- Les libellés de la console admin et des paiements sont disponibles en FR/EN, avec accents et apostrophes françaises.
- La facturation conserve au moins 20 px entre les titres et leur contenu, 12 px entre les cartes de comptes et 12 px entre les commandes. Les actions passent sur une colonne sur mobile et restent lisibles dans les thèmes clair et sombre.
- Validation : `node scripts/test-admin-billing-ux.mjs` (frontend sur le port 3100, Chrome disponible, API simulées) couvre les deux langues, les deux thèmes, les largeurs 390/1440 px, les onglets admin et les changements de formule, paiements manuels et remboursements.
- Activation manuelle (2026-11-12) : pour le compte sélectionné, le bloc « Accès et limites » affiche la limite de l'offre et la fin d'essai, et permet de fixer une limite de participants (Organisation) et une date de fin d'accès (pilote, essai prolongé, licence annuelle). Vide = valeur de l'offre. Une section « Demandes d'activation et de contact » liste les demandes reçues (filtre activations seules / toutes / par statut) avec offre, effectif, pays et message, et permet de passer chaque demande en Nouvelle, En cours, Activée ou Clôturée.
- Tarification (2026-11-24) : l'onglet « Tarification » pilote la page Tarifs et l'espace compte. Chaque formule a un bloc « Contenu de la page Tarifs » par langue (`LOCALE_META`) : nom, description, fonctionnalités, badge, texte du bouton et libellés de prix (général, mensuel, annuel, texte avant et sous le prix), enregistrés dans `localized_content`. Le prix annuel total (`annual_price_cents`) se saisit à côté du prix. Lecture commune dans `lib/pricing-plan-content.js` : la langue demandée, sinon le français, puis les champs de base (nom, description, fonctionnalités hors codes internes comme `all_challenges`, bouton) ; sans libellé de prix, le montant est calculé depuis le prix facturé. La liste admin montre le nom, le badge et le prix tels que vus par le visiteur, avec « facturé X » quand le libellé diffère du prix facturé. Les clés inconnues de `localized_content` sont conservées à l'enregistrement. Contrat vérifié par `node scripts/test-pricing-content.mjs` (inclus dans `npm run test:unit:pricing`).

## Etat actuel

- `frontend-next/` porte les parcours utilisateur actifs: manager, admin, participant et les pages publiques principales.
- Le frontend legacy vanilla a ete retire du repository pour reduire la dette technique.
- Les changements en cours doivent rester alignes avec la navigation produit actuelle et les checks de go-live du projet.

### Lisibilite de l'administration

- Les formulaires de creation et de modification suivent les surfaces du theme, y compris en mode sombre automatique.
- La liste des sessions affiche le créateur de chaque session (nom et e-mail du manager) ; la recherche porte aussi sur ces informations.
- Les objectifs distinguent les etats selectionne, disponible et indisponible sans reduire l'opacite du texte. La limite de trois objectifs et la navigation clavier sont conservees.
- Validation : `node scripts/test-admin-theme.mjs` (frontend sur 3100, Chrome disponible, API simulees) : FR/EN, mobile/desktop, clair/sombre/automatique, contraste du texte d'au moins 4,5:1 et selection des objectifs.
- Organisation du code (2026-11-25) : `app/admin/AdminClient.js` garde l'etat, le chargement des donnees et toutes les actions (creation, modification, suppression) ; le rendu de chaque onglet est dans `app/admin/tabs/` (`AnalyticsTab`, `UsersTab`, `ParticipantsTab`, `SessionsTab`, `ChallengesTab`, `PricingTab`, `LandingTab`), qui recoit l'etat et les actions en props ; seul `QuizTab` gere ses propres donnees. Le tableau de bord reste dans `AdminDashboardPanel`, les fenetres de modification d'un utilisateur ou d'un participant dans `AdminClient`.
- Reinitialisation d'un mot de passe (2026-11-27) : dans les onglets Utilisateurs et Participants, le bouton 🔑 de chaque ligne demande un nouveau mot de passe ; laisse vide, le backend en genere un temporaire, affiche une seule fois dans le message de confirmation. Routes : `PATCH /users/:id/password` (admin, ou l'utilisateur lui-meme) et `PATCH /participants/:id/password` (admin).
- Onglet « Quiz » (2026-12-18, `app/admin/tabs/QuizTab.js`, `?tab=quiz`) : la banque du quiz et le taux de reussite de chaque question dans les vrais quiz, a partir de `GET /quiz/admin/questions/stats`. Contrairement aux autres onglets, il charge et modifie lui-meme ses donnees. En tete : questions actives, questions jouables en FR, EN et AR, quiz termines, reponses donnees et reussite moyenne. Trois reperes servent de filtres : trop dure (moins de 25 % de bonnes reponses), trop facile (plus de 90 %), les deux a partir de 8 reponses, et jamais jouee. Filtres : recherche (question, reponses, identifiant, traductions, sans tenir compte des accents), theme, langue, statut, origine ; tri par reussite (par defaut les moins reussies d'abord), par nombre de reponses ou par date. En depliant une question : temps moyen, difficulte, part de chaque reponse avec la bonne reponse et le piege frequent (mauvaise reponse choisie par au moins un tiers des joueurs), explication, traductions et bouton Desactiver/Reactiver (`PUT /quiz/admin/questions/:id` avec `{ is_active }`). Le texte d'une question de la banque se modifie dans les fichiers de la banque cote backend, pas ici ; « Synchroniser la banque » appelle `POST /quiz/admin/questions/seed`. Les calculs (reperes, filtres, tri, resume) sont dans `lib/admin/quizStats.mjs`, testes par `npm run test:unit:admin-quiz`. Les textes sont dans `adminQuiz` (FR/EN ; l'arabe reprend le francais comme le reste de la console).
- `npm run test:ux:admin` (frontend sur 3100, Chrome disponible, API simulees) : en FR/EN, chaque onglet s'affiche, chaque formulaire de modification (utilisateur, participant, session, formule, bloc d'accueil) s'enregistre vers la bonne route, la suppression d'un participant n'envoie qu'un `DELETE` sur ce participant ; puis le test de theme ci-dessus.

### Minuteur des challenges

- Les commandes Pause / Reprendre sont compactes et centrees, sans occuper toute la largeur de la carte, avec une cible cliquable de 44 px de haut sur mobile et ordinateur. Validation FR/EN et clair/sombre : `npm run test:ux:shared`.
- Pour tous les challenges, le minuteur (carte mobile/desktop et rappel dans l'en-tete) reste masque avant le demarrage, pour l'animateur comme pour les participants.
- Il apparait au demarrage et reste disponible pendant les pauses et les transitions entre manches. Le retour a l'etat de preparation le masque de nouveau; le debrief conserve son comportement existant.
- Pour les mots croises, le chrono serveur ne se met pas en pause : le minuteur n'affiche ni Pause / Reprendre ni bouton de fin de partie.
- Validation mots croises : `npm run test:ux:crossword` (Chrome disponible, sans serveur requis).
- Validation : `node scripts/test-challenge-timer-visibility.mjs` (frontend sur 3100, Chrome disponible, API simulees) : les 10 challenges, animateur/desktop FR et participant/mobile EN, avant demarrage, en cours, en pause et apres reinitialisation.

### Labyrinthe : suivi et deplacements

- Les mini-grilles du facilitateur occupent leur largeur disponible, avec des cases jointives et un seul trait par mur. Les vies sont affichees sans cadre.
- Les points restent centres pendant leur animation. Les deplacements clavier, boutons et cases voisines sont affiches immediatement, puis reconcilies avec le serveur sans annuler les clics plus recents. Les erreurs et penalites restaurent la position confirmee.
- Validation : `npm run test:ux:labyrinthe` (frontend sur 3100, Chrome disponible, API simulees).

### Salle secrete : presentation des enigmes

- Salle Secrete II reutilise ce meme composant et ses styles, sans copie de l'interface. Son titre propre est conserve dans l'en-tete, le brief et les regles; le titre historique reste traduit en FR/EN.
- La nouvelle salle est creee en brouillon par la migration backend, avec une liste d'enigmes vide. Elle n'est pas proposee pour les sessions avant publication. Validation structure/titres : `npm run test:unit:escape-room`.
- Toutes les enigmes conservent 24 px entre le titre et la consigne, puis au moins 24 px avant le bloc visuel, sur mobile comme sur ordinateur.
- Les grilles de chiffres sont centrees et limitees a 280 px, avec des cases de 56 px de haut (50 px sur mobile), y compris pour Code mural.
- Validation : `node scripts/test-challenge-diagnostics-ux.mjs --escape-only` (frontend sur 3100, Chrome disponible, API simulees) : grilles, enigme textuelle et anagramme, themes clair/sombre, mobile EN et ordinateur FR, puis non-regression de la synchronisation et des commandes.

### Fin d'acces et limite de participants (accueil animateur)

- Limite de l'offre atteinte (2026-11-22) : toute reponse `PLAN_LIMIT_REACHED` (ajout d'un participant depuis l'accueil, creation d'une session dans le Session Builder, duplication d'une session depuis l'accueil) ouvre une modale commune (`components/PlanLimitDialog.js`, montee dans `app/layout.js`, declenchee par `notifyPlanLimit()` de `lib/plan-limit.js`) au lieu d'un toast d'erreur. Elle indique la limite atteinte (participants, sessions par mois ou sessions de l'essai) avec l'usage « X / limite » et propose « Ameliorer mon offre » (offre suivante : Essai → `/contact?plan=team`, Essentiel → `/contact?plan=enterprise`), « Comparer les offres » (`/pricing`) ou « Plus tard ». Le formulaire en cours (ajout de participant, duplication) se ferme pour ne pas empiler deux modales. Les participants qui rejoignent une session pleine gardent le message « Contactez votre organisateur », sans invitation a changer d'offre. Contrat verifie par `node scripts/test-plan-limit.mjs` (inclus dans `npm run test:unit:pricing`).

- Le compteur du bloc Participants affiche « X / limite participants » (participants distincts du compte, `participant_limit` du compte sinon `max_users` de l'offre).
- Quand la fin d'acces est depassee (`access_ends_at` fixe par l'admin, sinon `trial_end` pour l'offre Essai), un bandeau « Votre acces est termine » remplace le bouton « Creer une session » par « Demander l'activation » (`/contact?plan=team`). Les sessions et indicateurs restent consultables. Pour l'offre Essai en cours, le nombre de jours restants est affiche sous le titre Sessions.

### Filtres des sessions de l'accueil animateur

- L'accueil privilegie le message de bienvenue, puis les chiffres des KPI, les sessions et les participants. Le theme clair utilise un fond blanc pur, des cartes blanches a bordure fine et ombre discrete, et des sections sans cadre externe. Le theme sombre reste disponible.
- La vue rapide est secondaire et compacte. Les titres Sessions et Participants retrouvent l'accent colore du produit, sans grands fonds colores.
- Les filtres n'ont pas de cadre externe: recherche et statut restent visibles; la commande Periode affiche les deux dates a la demande et conserve leur valeur lorsqu'elle est repliee. Reinitialiser apparait seulement si un filtre est actif.
- La pagination est masquee pour zero ou une page; au-dela, elle reste compacte et alignee a droite. Les listes utilisent le defilement de la page plutot que des zones imbriquees.
- Le compteur « X sessions affichees sur Y » accorde le pluriel et n'affiche jamais un total inferieur au nombre de sessions visibles. En demo (`/demo`), le total est connu des le rendu serveur (plus de « 2 sur 0 » dans le HTML). La commande Periode utilise un chevron SVG decoratif, sans « + » textuel. En demo, la bulle « Commencez ici » se place a cote du bouton « Creer une session » (au-dessus sur mobile) pour ne jamais masquer les filtres.
- Les champs de recherche, statut et dates conservent une marge interieure horizontale de 16 px et un espacement de 16 px entre eux, sans deborder de leur cadre sur mobile.
- Validation: `node scripts/test-home-session-filters.mjs` (frontend sur 3100, Chrome disponible, API simulees): FR/EN, largeurs de 320 a 1755 px, ouverture au clavier de la periode, saisie, conservation et reinitialisation des filtres, pagination conditionnelle et navigation.

### Guide de demarrage de l'accueil animateur

- Le guide s'ouvre automatiquement a la premiere visite du manager, puis depuis « Ouvrir le guide de demarrage » dans la vue rapide.
- Trois etapes : creer la session, inviter l'equipe, lancer et debriefer. L'equipe n'a pas besoin d'etre inscrite a l'avance : apres la creation, le manager partage le lien ou le code de session et chacun rejoint avec son nom, sans compte.
- Ajouter les participants a l'avance reste possible : le lien de l'etape 2 ferme le guide et ouvre directement le formulaire « Creer un participant ».
- Une seule action principale, « Creer ma premiere session » (ou « Creer une session » si des sessions existent), mene au Session Builder ; « Plus tard » ferme le guide.
- Etapes en ligne reliees sur ordinateur, en frise verticale sous 760 px ; accent eclairci en theme sombre pour garder le contraste.

### Selecteur de langue

- Le bouton compact FR/EN ouvre un menu avec les noms natifs des langues, un badge de code et une coche pour la langue active. Le panneau utilise les couleurs du theme et reste dans la fenetre, y compris dans la navigation mobile.
- Entree, Espace et les fleches ouvrent le menu; les fleches et Debut/Fin deplacent le focus. Echap, Tab ou un clic exterieur ferment le menu. Le changement conserve le chemin et les parametres de l'URL, ainsi que la preference enregistree.
- Validation: `node scripts/test-language-switcher-ux.mjs` (frontend sur 3100, Chrome disponible): FR/EN, clair/sombre/automatique, mobile/desktop, souris, clavier, fermeture et conservation de l'URL.

### Page Contact

- Une carte unique reunit les coordonnees, le delai de reponse et le formulaire, sans cartes imbriquees ni colonne vide. L'introduction est raccourcie.
- Nom et email sont presentes ensemble, puis entreprise et effectif facultatifs. Le besoin et le message gardent toute la largeur. Les champs passent sur une colonne sur mobile.
- Demande d'activation (2026-11-12) : `?plan=team` ou `?plan=enterprise` (boutons de la page Tarifs et de « Mon compte ») preselectionne l'offre souhaitee et le besoin correspondant, et affiche un encart « nous activons votre offre sous 24 h apres reception du virement ». Trois champs facultatifs s'ajoutent : offre souhaitee, nombre de personnes a faire jouer, pays des equipes (Maroc, France, Autre). Ils sont transmis a l'API (`planCode`, `headcount`, `country`) et repris dans l'email recu par l'equipe.
- Les libelles obligatoires, l'autocompletion, le lien email et la politique de confidentialite restent accessibles au clavier. L'envoi conserve la protection CSRF, le champ anti-spam, les etats d'attente, les erreurs avec conservation du brouillon et la confirmation.
- Validation : `node scripts/test-contact-ux.mjs` (frontend sur 3100, Chrome disponible, API simulees sans envoi d'email) : FR/EN, clair/sombre/automatique, 320 a 1440 px, hauteur compacte (page < 1260 px et formulaire < 980 px a 1440 px depuis l'ajout des champs d'activation), clavier, validation, champs facultatifs, requete et CSRF, attente, erreurs 429/500/reseau, nouvelle tentative et succes.

### Page d'accueil (refonte 2026-11-29)

- Direction « cinq autour d'une table » : palette du reste du site (variables globales de `01-tokens-and-themes.css` : fond `--bg`, sections alternees `--bg-soft`, encre `--ink`), bleu de la marque reserve aux actions, violet du logo reserve au temps (minuteur, minutes du deroule), bleu nuit pour le dernier appel a l'action. Titres en Familjen Grotesk (`--font-home-display`, chargee par `app/layout.js` sans preload), en IBM Plex Sans Arabic pour l'arabe, sans espacement negatif. Styles dans `components/Home/HomeLanding.module.css`, theme sombre par `:root[data-theme='dark']`, mise en page en proprietes logiques (s'inverse seule en arabe).
- Ordre des sections (`app/page.js`, composants `components/Home/`) : hero avec illustration de cinq joueurs autour du minuteur (initiales fictives, bouton « Voir l'ecran de l'animateur » qui ouvre la vraie capture de `/demo`) ; deroule d'un defi de 20 minutes (0, 2, 5, 25 min) ; cinq defis du catalogue en liste (nom, sous-titre, joueurs recommandes, lien vers la fiche) ; « Pour qui » ; ce que l'on observe apres la session avec la mention RGPD ; FAQ (`HOME_FAQ_BY_LOCALE`, la meme que les donnees structurees) ; dernier appel a l'action.
- Aucun temoignage, logo client ni chiffre d'usage n'est affiche. Les textes viennent du dictionnaire (`landing.*`) et de `lib/landing/landingContent.js` (profils, resultats, libelles des boutons) ; le contenu d'accueil du CMS n'est plus lu par la page.
- Validation manuelle : FR/EN/AR, clair/sombre, 390, 768 et 1440 px, sans defilement horizontal.

### Pied de page et section « Pour qui »

- Le pied de page affiche `contact@teamblender.io` (lien `mailto:`) dans la colonne Contact, sous « Parler a un expert ». Le lien LinkedIn pointe vers la page publique de l'entreprise.
- La section « Pour qui » de l'accueil presente trois profils : RH, managers, et coachs, formateurs et Scrum Masters qui animent des formations, ateliers ou retrospectives en entreprise. Trois colonnes ouvertes (sans carte) sur desktop a partir de 900 px, une colonne en dessous, chacune marquee par un filet de couleur.

### Page Tarifs

- L'introduction conserve le titre et une phrase qui annonce ce qui est inclus partout (tous les defis, synthese de fin de session) et ce qui distingue les offres (participants, sessions, comptes), sans tag Tarification ni phrase promotionnelle intermediaire.
- Grille Essai / Essentiel / Organisation (2026-11-12) : trois offres lues depuis `/pricing-plans` (secours : `lib/pricingFallbackPlans.js`, contrat verifie par `node scripts/test-pricing-display.mjs` ; `plan_code` inchanges `trial`/`team`/`enterprise`). Pas de bandeau « Comment ca marche » : l'explication d'une session vit dans la FAQ. Le choix Mensuel/Annuel est centre sans cadre et affiche l'economie annuelle. Les cartes sont centrees et listent toutes « Tous les defis » en premiere ligne puis participants (20 / 40 / sur mesure), sessions (5 au total / illimitees / illimitees), « Synthese a la fin de chaque session », comptes (1 / 1 / jusqu'a 10 comptes manager et RH) ; Organisation ajoute « Assistance prioritaire » et le badge « Multi-comptes ». Essentiel porte le badge « Recommande », une bordure marquee et le seul bouton plein ; Essai et Organisation ont un bouton a contour. Prix : « 0 € / pendant 30 jours », « 39 €/mois » ou « 29 €/mois / facture 348 €/an », « A partir de / 1 800 €/an ». Essai mene a `/signup`, Essentiel a `/contact?plan=team`, Organisation a `/contact?plan=enterprise`. Sous les cartes, la mention « lien ou code, sans compte ». Une FAQ (qu'est-ce qu'une session : plusieurs defis, idealement 4 participants, plusieurs sessions avec les memes defis pour toute l'equipe ; participant ; fin d'essai ; paiement par virement ; plus de 40 personnes) precede le bloc accompagnement.
- Compte (`/account`) : le sous-titre d'usage affiche « {sessions} sessions au total » quand l'offre active porte un plafond de sessions (`max_sessions_per_month`, lu comme un total pour l'essai), sinon « sessions illimitees ». Quand l'essai a consomme ses 5 sessions, `POST /sessions` repond `PLAN_LIMIT_REACHED` (`details.metric = max_sessions`) et le Session Builder ouvre la modale « limite de l'offre atteinte » (voir ci-dessous).
- Frequence de facturation, Mensuel, Annuel et Devise affichee sont alignes sur une ligne sur grand ecran. Sur mobile, le choix de periode occupe une ligne complete et le selecteur de devise reste facile a atteindre. La devise affichee par defaut depend du pays de l'IP (en-tete `x-vercel-ip-country` ou `cf-ipcountry`) : DH pour le Maroc, $ pour les Etats-Unis, € partout ailleurs et quand le pays est inconnu. Le visiteur peut toujours changer de devise. Les controles affichent un focus clavier visible; le mode sombre ne presente aucun cadre autour de la barre ni du groupe Mensuel/Annuel.
- Validation : `node scripts/test-pricing-controls-ux.mjs` (frontend sur 3100, Chrome disponible, API simulees) : FR/EN, clair/sombre/automatique, 320 a 1440 px, alignement, absence de cadres sombres, changement de frequence et de devise, devise par defaut selon le pays (aucun, MA, US, FR).

### Creation rapide d'une session

- Une carte unique de 1040 px maximum regroupe les informations, les objectifs multiples, le mode de progression et les participants facultatifs. Seul le nom est obligatoire.
- L'ajout anticipe de participants est replie par defaut; le compteur et la selection restent synchronises apres fermeture. Le code d'invitation est disponible apres creation.
- Le titre garde une marge sous la navigation. Les mentions du mode de progression et du caractere facultatif des participants sont entre parentheses pres de leur titre, en FR/EN et dans tous les themes.
- Annuler revient a l'accueil et reste visible sous forme de bouton secondaire. Creer la session ouvre le choix des challenges; une mention sous le bouton l'annonce avant validation. Sur mobile, les deux actions prennent toute la largeur. Les erreurs conservent les valeurs saisies.
- Validation: `node scripts/test-session-creation-layout.mjs` (frontend sur 3100, Chrome disponible, API simulees): FR/EN, clair/sombre/automatique, 320 a 1440 px, dimensions et absence de cadres imbriques, creation avec et sans participants, objectifs multiples, modes manuel/automatique et erreur serveur.
- Non-regression: `npm run test:unit:builder`, `npm run test:ux:builder` et `npm run test:ux:planning`.

### Choix des challenges dans le Session Builder

- Les tags des cartes utilisent des fonds transparents a 10 % et des bordures fines uniformes : bleu pour l'effectif, cyan pour la duree, turquoise pour la categorie et lavande pour les objectifs. Le texte suit le theme pour garder un contraste d'au moins 4,5:1.
- Validation des tags : `node scripts/test-catalog-tag-colors.mjs` (frontend sur 3100, Chrome disponible, API simulees) : FR/EN, clair/sombre/automatique, preference explicite opposee au systeme, 320 a 1440 px, transparence, contraste, absence de coupure et ajout d'un challenge.
- Un repère de progression visible précède le choix des challenges : « Composer », « Configurer », puis « Lancer ». L’étape courante suit la sélection, et le lancement passe à l’état prêt quand au moins un challenge est choisi.
- Le repère reste distinct des informations de session, se réorganise en colonne sur mobile et est disponible en FR/EN.
- Apres la creation, la section « Composer votre programme » regroupe deux cartes de meme importance, chacune avec une icone et un chevron : « Selection manuelle » ouvre le catalogue et « Programme guide » ouvre la proposition selon les objectifs, l'effectif et la duree souhaitee.
- Ce choix n'ajoute aucune etape a la creation de session. Le catalogue reste accessible, et une proposition appliquee peut toujours etre configuree, retiree ou reordonnee avant le lancement.
- Les cartes sont cote a cote sur grand ecran et empilees sur mobile, avec navigation clavier et libelles FR/EN.
- Validation : `npm run test:ux:planning` (progression FR/EN, états et responsive) et `npm run test:ux:builder` (frontend sur 3100, Chrome disponible, API simulees).

### Gestion des participants par le manager

- Après la création, le formulaire se ferme et une fenêtre de confirmation affiche l’identifiant et l’adresse e-mail du participant.
- Les fenêtres de création et de modification alignent le titre et le sous-titre, avec des marges intérieures de 20 à 32 px et au moins 16 px autour des libellés du formulaire, sans débordement dès 320 px de largeur.
- Dans « Modifier le participant », « Renvoyer le lien de réinitialisation » envoie un nouveau lien à l’adresse enregistrée. Enregistrer d’abord les modifications d’adresse ; le manager ne choisit ni ne voit le mot de passe.
- La réinitialisation distingue le titre, l’adresse de destination et le rappel d’enregistrement. Les boutons Annuler et Enregistrer restent sans bloc de fond ni bordure de séparation, alignés et de même hauteur (empilés sur mobile).
- Le renvoi affiche une confirmation après acceptation de l’envoi par le service e-mail ; les erreurs restent visibles dans le formulaire. Les boutons sont désactivés pendant l’envoi.
- Validation : `node scripts/test-manager-participant-form.mjs` (frontend sur 3100, Chrome disponible, API simulées ; FR/EN, mobile/desktop, erreur puis renvoi, modification et création). Lancer le frontend avec `npm run dev` : les assertions utilisent les noms lisibles des classes CSS modules et ne sont pas compatibles avec les noms générés par un build de production.

### Salle Secrete en live

- Les commandes indice, passage et pause/reprise restent visibles sur mobile et desktop, avec icones, focus clavier et desactivation pendant une action. Un indice deja debloque ne peut pas etre demande une seconde fois.
- Les fins par reussite (`escaped`), timeout ou echec affichent un titre compact, une issue lisible, des dates localisees et un debrief en equipe. La progression distingue explicitement les enigmes franchies des seules enigmes resolues.
- Validation: `node scripts/test-challenge-diagnostics-ux.mjs --escape-only` (API simulees, FR/EN, mobile/desktop, pause/reprise, indice, passage et debrief).

### Sessions des participants

- Les sessions assignees reprennent les styles partages des cartes de l'accueil: fond, bordure, ombre, titre, badges de statut et pied de carte, en clair comme en sombre.
- Le titre « Sessions assignees » utilise le meme accent degrade que Sessions et Participants sur l'accueil. Les cartes ont un repere colore par statut et un espacement resserre; Rejoindre garde une hauteur compacte de 44 px et reste accessible au clavier et sur mobile.
- Le titre de la session live reprend le meme accent degrade que les titres Sessions et Participants de l'accueil, y compris avec le theme automatique. Validation: `node scripts/test-session-title-theme.mjs` (frontend sur 3100, Chrome disponible, API simulees; desktop/mobile et preferences clair/sombre/automatique).
- Seules les sessions en cours proposent Rejoindre; l'attente du lancement et le rafraichissement automatique restent inchanges.
- Toute nouvelle connexion participant (mot de passe, OAuth, code ou reprise d'acces) ouvre d'abord l'accueil, meme si la session est deja lancee. Le participant doit cliquer sur Rejoindre dans sa carte de session pour entrer dans le live.
- Les sessions assignees restent accessibles dans la salle d'attente. Apres le clic sur Rejoindre (carte ou code), le challenge actif s'ouvre directement, sans afficher une salle d'attente intermediaire. Sans challenge actif, la salle d'attente reste disponible et ouvre automatiquement le challenge au lancement par l'animateur. Les changements de session et l'historique du navigateur resynchronisent la salle d'attente. Une erreur de connexion reste visible et permet de reessayer sans quitter l'accueil.
- L'accueil participant ne charge plus la liste nominative de tous les inscrits sous un faux bloc « Equipe ». Les equipes et interactions propres aux challenges ne changent pas.
- Les erreurs de chargement des sessions sont affichees sans masquer les cartes deja chargees; le rafraichissement retente automatiquement. Un acces de reprise reste limite a sa session et ne propose pas l'ajout d'une autre session.
- L'en-tete de l'accueil participant n'affiche une action que pour la session selectionnee; il n'y a plus de bouton « Revenir a la connexion » (la deconnexion reste dans le menu du compte). La saisie d'un code de session ouvre la meme fenetre depuis deux endroits: l'action principale de l'etat « Aucune session assignee », et un lien discret « Vous avez un code de session ? » sous les sessions assignees.
- Validation de non-regression: `node scripts/test-participant-navigation.mjs` (frontend sur 3100, Chrome disponible, API simulees): FR/EN, mobile/desktop, navigation, reprise, lancement, erreurs, ajout par code depuis la liste et depuis l'etat vide.
- Validation: `node scripts/test-participant-session-cards.mjs` et `node scripts/smoke-participant.mjs --assigned-sessions-refresh` (frontend sur le port 3100, Chrome disponible). Les API sont simulees localement, sans modifier de session reelle.

- Reprise participant:
  - Un nouvel invite revient via le formulaire habituel avec le meme code, prenom et nom, y compris apres deconnexion ou sur un autre navigateur. Il retrouve sa participation et ses resultats, passe d'abord par l'accueil, puis clique sur Rejoindre. Les homonymes doivent utiliser des noms distinctifs; ce mode accepte le risque d'usurpation par une personne connaissant le code et le nom.
  - La page de connexion n'affiche plus de bloc « Reprendre ma participation », et aucune fenetre de conservation d'acces ne s'ouvre automatiquement. Les liens personnels restent disponibles en action secondaire et la page de secours `/resume` est conservee.
  - La navigation participant n'affiche pas de bouton `Conserver mon acces`: le participant ne genere pas lui-meme de lien personnel. Pour changer d appareil, il revient avec le meme code, prenom et nom, ou demande un lien a l animateur.
  - Une deconnexion volontaire invalide l acces memorise du navigateur courant.
  - Les secrets memorises sont valables 30 jours au maximum. Les liens personnels sont a usage unique; leur utilisation conserve l identifiant participant, l equipe et les resultats enregistres. Les anciens comptes ne sont ni convertis ni supprimes automatiquement.
  - Le QR code des liens personnels generes par l animateur est produit dans le navigateur, sans service externe.
  - L animateur retrouve `Retablir l acces` dans `Infos de session` > `Gerer les participants`, verifie l identite, puis genere un lien personnel valable 10 minutes.
  - La page `/resume` retire le secret du fragment URL et n initialise pas les outils analytiques. Ouvrir le lien ne le consomme pas: une confirmation est requise.
  - Un acces de reprise est limite a la session; les actions de compte et l ajout d autres sessions necessitent une connexion au compte participant.
  - Validation: `node scripts/test-participant-recovery.mjs` et `node scripts/test-participant-recovery-ux.mjs` (frontend sur 3100 et Chrome disponible). La suite UX couvre FR/EN, desktop/mobile, retour par code apres deconnexion, absence de bloc, de popup et de bouton `Conserver mon acces`, secours animateur, lien invalide, absence de collecte analytique sur la page de reprise et deconnexion sans stockage local. Les API sont simulees; aucun participant reel n est modifie.

### Disposition des sessions en direct

- Les vues animateur et challenge participant sont centrees et limitees a 1360 px. Le zoom du navigateur reste libre; une grande fenetre ou un dezoom laisse davantage d'espace autour du contenu.
- L'en-tete de session et la grille CoPuzzle restent ancres en haut, sans repartir la hauteur libre dans les panneaux. Sur mobile, les controles et le jeu se reorganisent avec defilement vertical.
- Validation: `npm run test:ux:session-layout` (frontend sur le port 3100, Chrome disponible). Lancer le frontend avec `npm run dev` : les assertions ciblent les noms lisibles des classes CSS modules et ne sont pas compatibles avec les noms générés par un build de production. La suite applique les feuilles de style source à l'interface; les API et le temps réel sont simulés localement. Elle couvre les deux rôles, FR/EN, clair/sombre et des fenêtres CSS de 320 à 2560 px de large et de 900 à 1800 px de haut pour reproduire l'espace disponible au dézoom.

### Session Builder

- Le catalogue utilise des cartes de hauteur uniforme et des badges sans doublons.
- Une activite deja ajoutee affiche un statut non destructif; sa suppression reste disponible dans la selection.
- Les objectifs de session acceptent une multiselection. Les suggestions de programme retiennent les challenges correspondant a au moins un objectif choisi, sans bloquer la selection manuelle.
- La poignee de la selection permet de reordonner a la souris, au tactile ou avec les fleches haut/bas du clavier. Les actions secondaires apparaissent au survol et au focus, et restent visibles sur ecran tactile.
- Les trois actions de copie partagent un style neutre et confirment la copie; un echec du presse-papiers affiche une notification.
- La carte de session conserve trois partages distincts : message d'invitation complet (lien et code), lien seul et code seul. Le lien revient a la ligne sur mobile et le code reste selectionnable. Deux actions d'envoi s'y ajoutent : « Partager l'invitation » (feuille de partage native, affichee seulement si le navigateur supporte la Web Share API, surtout mobile) et « Envoyer par e-mail » (`mailto:` avec objet et message prepares).
- Les icones d'information et de sauvegarde ont des infobulles au survol et au clavier (Echap pour masquer). Une sauvegarde reussie confirme explicitement l'enregistrement via les notifications existantes.
- Le lancement reste conditionne a la presence d'au moins une activite, sans minimum d'inscrits ajoute. Une explication visible accompagne l'etat desactive; le bouton actif conserve sa forme et son degrade avec un contraste renforce.
- Validation: `npm run test:unit:builder` et `npm run test:ux:builder` (frontend lance sur le port 3100, Chrome disponible). Le test UX utilise des reponses API locales simulees, sans modifier de session reelle.
- Sauvegarde de la selection (verifiee par `scripts/test-session-builder-persistence.mjs`, inclus dans `npm run test:ux:builder`) : chaque changement est enregistre sur la session environ 1,2 s plus tard, par un seul `PUT /sessions/:id` portant la selection finale ; rien n'est envoye au chargement, ni avant que la session ait repondu, ni pour une session deja lancee (statut autre que `preparee`), ni quand la selection revient a l'etat enregistre. Un echec est retente au changement suivant et la selection reste dans le brouillon local (`sessionBuilderDraft:<id>`). Au rechargement, la session l'emporte des qu'elle a des defis ; si elle est vide, un brouillon local plus recent que `updatedAt` est repris puis enregistre. Sauvegarde manuelle et lancement : `PUT` de la selection, relecture de la session, un `PATCH .../config` par defi, puis pour le lancement un `PUT` avec `status: en_cours` et la langue, une seule fois meme en cas de double clic.
- Organisation du code (2026-11-25) : `app/session-builder/SessionBuilder.js` garde l'etat, le chargement, la sauvegarde et le lancement ; l'ecran de creation (`SessionCreationForm`), le panneau d'invitation (`SessionInvitePanel`), la fenetre de modification des informations (`SessionInfoEditModal`) et celle du programme guide (`ProgramProposalModal`) sont dans `components/SessionBuilder/` et recoivent l'etat et les actions en props. `SessionCreationForm` importe `SessionBuilder.module.css` avant `CreationForm.module.css`, comme `SessionBuilder.js` : les deux modules stylent les memes elements et l'ordre fixe la cascade.

### Mots croises Live

- Un refus de lancement affiche un seul bandeau, sans alerte rouge en doublon.
- Avant le lancement, les regles occupent toute la largeur disponible sur desktop et mobile, avec le bouton de demarrage du facilitateur a la place de l'arene. Les participants voient les regles et attendent le lancement confirme par le serveur.
- Apres le lancement, la grille occupe environ 70 % de l'espace de jeu et les definitions 30 % sur desktop. Le compteur « 0/15 mots trouves » remplace la barre de progression et les pourcentages. Les regles restent consultables depuis l'en-tete.
- Un seul chrono compact, sans anneau decoratif ni doublon dans l'en-tete, occupe une colonne fixe a droite sur desktop et passe en haut a droite sur mobile. Le classement en direct suit le chrono. Le bilan final retire le chrono et utilise toute la largeur.
- La grille utilise des cases adaptatives de 44 a 64 px et davantage de hauteur; les grandes grilles restent defilables sans debordement de la page.
- Aucun nombre minimum ou maximum de participants ne bloque Crossword Live, y compris en solo, sans participant connecte ou au-dela de cinq participants. Les regles le conseillent pour 2 a 5 participants. Les anciennes limites du catalogue ne filtrent plus les programmes proposes.
- Le panneau de reponse n'est pas modal : sans voile, il se place en haut de la colonne des definitions sur desktop et en bas de l'ecran sous 960 px, la grille restant visible et cliquable au-dessus. Cliquer une autre case change de mot sans le fermer; Echap ou × le ferment.
- On tape directement dans les cases du mot : les lettres deja revelees restent en place et la saisie remplit les cases vides. Taper le mot entier, lettres revelees comprises, est aussi accepte.
- Les boutons ‹ / › passent au mot non resolu precedent ou suivant (ordre des definitions : horizontal puis vertical).
- Quand le mot en cours est trouve, le panneau l'indique pendant 1,5 s (« Bravo » pour soi, « Trouve par … » pour un autre joueur), puis passe au mot non resolu suivant.
- Classement : les scores egaux partagent le meme rang, un joueur sans mot trouve n'a pas de rang. « Dernieres decouvertes » affiche les 8 plus recentes, la plus recente en premier.
- Validation: `npm run test:ux:crossword` (Chrome disponible, sans serveur). La suite couvre le parcours regles/lancement/arene, les deux roles, FR/EN, les dispositions desktop/mobile et les interactions temps reel simulees.

### Securite du compte

- Les managers et admins disposent de quatre onglets distincts: Profil, Securite, Formules et Factures. Les participants conservent uniquement Securite.
- Tous les onglets partagent une zone de meme largeur et de meme hauteur (`clamp(34rem, 70dvh, 48rem)`). Le contenu long defile a l'interieur sans deplacer les onglets ou le pied de page; la gouttiere de defilement reste reservee.
- Formules (2026-11-12) : seules les offres gratuites peuvent etre choisies depuis le compte. Le bouton d'une offre payante envoie vers `/contact?plan=<code>` ; aucun paiement par carte n'est ouvert.
- La barre reste sur une ligne et defile horizontalement sur les petits ecrans. Navigation au clavier: fleches gauche/droite, Home et End. L'URL `?tab=profile|security|pricing|invoices`, les liens directs et precedent/suivant du navigateur restent synchronises sans rechargement. Les brouillons et choix de formule sont conserves entre les onglets.
- Les factures utilisent l'historique et le telechargement existants, desormais dans leur propre onglet, avec un etat vide explicite. Aucun nouveau service de facturation n'est ajoute.
- Validation: `npm run test:ux:account` (frontend sur 3100, Chrome disponible, API simulees): geometrie stable a 1 px pres, absence de debordement de 320 a 1440 px, FR/EN, clair/sombre/automatique, liens directs et historique, clavier, conservation des valeurs, enregistrement du profil, selection d'une formule (redirection vers `/contact?plan=team`) et telechargement.
- Organisation du code (2026-11-25) : `app/account/page.js` garde l'etat, le chargement et les actions ; le rendu des onglets est dans `AccountProfilePanel`, `AccountSecurityPanel`, `AccountPricingPanel` et `AccountInvoicesPanel` (meme dossier), qui recoivent l'etat et les actions en props. Les styles sont dans `app/account/account.css` (classes `.account-*` et variables `--account-*` propres a la page).

La 2FA et la gestion des appareils connectes ne sont pas encore disponibles cote serveur. La page compte explique ces limites en FR/EN et desactive les actions correspondantes, sans confirmation de succes ni liste d'appareils fictive. Le changement de mot de passe reste disponible pour les managers, admins et participants.

Validation: `npm run test:ux:account` avec le frontend sur le port 3100 et Chrome disponible. Le test utilise des reponses API locales simulees, couvre les roles manager/admin/participant en FR/EN sur desktop/mobile et verifie ces limites apres rechargement.

### Quiz, preferences et resultats

- La vue facilitateur du quiz presente les propositions en lecture seule, sans selection ni confirmation d'envoi. Un bandeau informatif explique que seuls les participants repondent, avec un contraste teste a 4.5:1 minimum dans les deux themes. L'animateur dispose de « Reveler la reponse » pendant la question, « Question suivante » pendant la revelation et « Revanche avec de nouvelles questions » sur l'ecran final.
- Vue animateur pendant une question (2026-12-18, `QuizHostConsole` dans `TheQuizScreens.js`, calculs dans `lib/challenges/quizHostConsole.mjs`) : sous la question, un panneau visible par l'animateur seul montre la repartition des reponses en direct (nombre et pourcentage par proposition, prenoms de ceux qui l'ont choisie, « X reponses sur Y »). La bonne reponse et l'explication « a lire a voix haute » sont cachees par defaut et s'affichent avec un bouton ; le panneau entier peut etre masque avant un partage d'ecran. Les deux choix sont gardes dans le navigateur (`tb-quiz-host-panel`, `tb-quiz-host-answer`). Les donnees viennent de `live_answers_by_participant` et `host_answer_key`, que le serveur n'envoie qu'a l'animateur ; un participant ne voit jamais ce panneau. Calculs testes par `npm run test:unit:runtime`, panneau couvert par `npm run test:ux:quiz`.

- Ecran participant du quiz (`components/Challenges/TheQuiz/`) :
  - Reponse en un geste : toucher une proposition (ou la touche 1-4, ou Entree/Espace sur la proposition focalisee) l'envoie et la verrouille, avec une courte vibration si l'appareil le permet. Il n'y a plus de bouton « Valider ». Aucune reponse n'est selectionnee par defaut. Les fleches deplacent seulement le focus. Les raccourcis 1-4 ne s'appliquent pas dans le chat, les champs de saisie, les boutons ni les dialogues.
  - Pendant la question : la question, les 4 propositions, le chrono et la liste des prenoms avec ✓ ou « … » (`answered_participant_ids`, qui a repondu mais jamais quoi). Le classement est replie sur une ligne (« Vous etes 2e · 3 pts »), le chat reste replie.
  - Revelation (phase serveur `question_result`, 10 s par defaut, `reveal_seconds`) : la bonne reponse s'allume en vert dans la grille, la mienne en rouge si elle est fausse, avec le nombre de joueurs par proposition, l'explication (« Le saviez-vous ? »), la liste « Qui a repondu quoi » (choix, temps, +1) et le compte a rebours de la question suivante. Quand tous les participants connectes ont repondu, la revelation arrive sans attendre la fin du chrono.
  - La phase intermediaire `leaderboard_live` est supprimee ; un classement compact (top 5 et ma ligne) reste visible a cote.
  - Fin de partie : podium, moments forts (reponse eclair, question piege, meilleure serie) calcules par le serveur, classement complet et recapitulatif des questions replie. Le debrief chiffre reste dans les resultats de session.
  - Les textes FR/EN/AR sont dans `lib/i18n/dictionaries/<langue>/challengeQuiz.js`. Les questions, explications et prenoms utilisent `dir="auto"` pour rester lisibles en arabe.
  - Les questions de la manche « notre entreprise » (`round: 'company'`) affichent un badge ambre « Notre entreprise » a la place du theme.
- Configuration du quiz dans le Session Builder (`components/SessionBuilder/QuizConfigFields.js`, regles dans `lib/session-builder/quizCompanyRound.mjs`) :
  - Themes en puces, avec le nombre de questions jouables dans la langue de la session (`GET /api/quiz/categories?locale=`). « Tous les themes » par defaut ; si la selection compte moins de questions que demande, un message previent que le quiz completera avec d'autres themes. Si la liste ne charge pas, le quiz pioche dans tous les themes.
  - Temps par question en puces : 10, 15, 20 (par defaut), 30 ou 45 s ; une ancienne valeur hors liste reste affichee et selectionnee. Duree estimee affichee (temps de reponse + 10 s de revelation par question).
  - Manche « notre entreprise » : de 3 a 10 questions ecrites par le manager (question, 4 reponses dont une bonne a cocher, anecdote facultative), jouees a la fin du quiz et ajoutees au nombre de questions. Enregistrer est bloque tant que la manche activee compte moins de 3 questions completes ou contient une question incomplete ou a reponses en double ; les questions vides sont ignorees. Les questions restent dans la configuration de la session et ne rejoignent jamais la banque partagee.
- Les questions, corrections et classements proviennent uniquement du serveur. Un classement vide en cours de partie est en attente; un classement final vide indique qu'aucun score n'est enregistre; une donnee absente ou une erreur est signalee comme indisponible. Aucun score ni gagnant de demonstration n'est injecte.
- Navigation compacte et contraste renforce sont enregistres dans `localStorage` (`tb_display_preferences`), puis appliques sur toutes les pages dans ce navigateur. Ces reglages ne sont pas synchronises avec le compte ni avec d'autres appareils. Le contraste renforce augmente la lisibilite des textes secondaires utilisant les tokens de couleur partages; il ne remplace pas un audit d'accessibilite de chaque challenge. Theme et langue restent immediats. Les rappels et resumes configurables sont clairement desactives faute de support serveur.
- La page Preferences conserve 36 px entre la navigation et la premiere carte, sur mobile et desktop, y compris en navigation compacte. La largeur des cartes et les espacements entre sections restent inchanges; `npm run test:ux:preferences-results` verifie ces dimensions.
- Chaque section Preferences affiche un seul titre accessible. Le choix de langue tient sur une ligne, y compris sur mobile, et le bloc de personnalisation sans reglage a ete retire. Les rappels avant les sessions planifiees restent indisponibles: aucun abonnement utilisateur ni envoi planifie correspondant n'est implemente. Le rappel serveur des sessions creees mais jamais lancees (J+3) est un mecanisme distinct.
- La page de resultats ne presente les donnees qu'apres chargement valide des quatre API (session, resultats, participation, indicateurs). Une erreur HTTP, reseau ou de format affiche une explication et une action Reessayer, et non une session vide.

Validation: `npm run test:unit:truthfulness`, `npm run test:unit:builder` (regles de la manche entreprise), `npm run test:ux:quiz` et `npm run test:ux:preferences-results`. Les suites UX necessitent le frontend sur le port 3100 et Chrome; elles simulent localement les API et Socket.IO, sans modifier de compte ou de session reelle. Elles couvrent FR/EN et desktop/mobile, le chat, les classements vides/absents/reels, la persistance, les echecs de stockage, la reduction effective de la hauteur de navigation, le contraste (minimum 4.5:1 sur le texte teste), les erreurs 503 et les tentatives de rechargement.

### Debriefs des challenges

- Les neuf challenges chronometres retirent le panneau Chrono et l'horloge de l'en-tete en debrief, sans modifier le minuteur ni ses commandes pendant le jeu.
- L'analyse occupe toute la largeur; les contenus secondaires utiles passent sous le bilan et les panneaux vides sont masques. Le temps total reste une donnee de resultat.
- Les titres du bilan et des enseignements sont renforces, les indicateurs agrandis et les emoticones decoratives du debrief retirees. Les scores et conclusions restent issus des donnees existantes.
- Indicateurs d'equipe dans les debriefs (`components/Challenges/TeamIndicators.js`, calcul dans `lib/challenges/teamIndicators.js`): radar et barres de cohesion, communication, leadership partage et resolution de problemes (0-100), toujours collectifs. Phrase, CoPuzzle, Pixel Architect et Labyrinthe les tirent du resume du challenge (avancement, score, messages du chat); Mots croises ajoute le leadership partage (equilibre des mots trouves par joueur); Escape Room et Vrai ou Mensonge affichent cohesion et resolution seulement; le Quiz affiche la repartition des points (`ScoreBars`). Un indicateur sans donnee est affiche « Non mesure », jamais invente. Lab d'Innovation et Mission Critique gardent leurs indicateurs calcules par le backend.
- Debrief final de session (`/session-results/[sessionId]`): profil d'equipe de la session (participation, reussite des challenges, equilibre des contributions) et barre de reussite par challenge. Test: `npm run test:unit:team-indicators`.
- Validation: `npm run test:ux:debrief` avec le frontend sur le port 3100 et Chrome disponible. Les 72 transitions jeu/debrief simulees couvrent les neuf challenges, les roles facilitateur/participant, FR/EN et desktop/mobile en clair/sombre; elles verifient la disparition effective des horloges, la largeur du contenu, les titres, le contraste des indicateurs (minimum 4.5:1) et l'absence de debordement horizontal.

### Accessibilite et fiabilite partagees

- Le guide de preparation reste dans le Session Builder, mais n'apparait plus dans la vue facilitateur des challenges.
- En mode sombre (explicite ou systeme), les panneaux de jeu des dix challenges et les cartes partagees de regles, chat et chrono reprennent le degrade bleu-vert de Timeline/Backlog de Mission critique. Le centre du chrono utilise aussi ce fond; les couleurs de progression et d'alerte restent inchangees. Le theme clair conserve ses fonds existants.
- Validation des fonds: `npm run test:ux:challenge-theme` (Chrome disponible, sans serveur). La suite charge les CSS reels des dix challenges et des panneaux partages sur desktop/mobile, compare les fonds calcules en sombre explicite/systeme et verifie le retour au clair.

- Les fenetres de regles, le chat, les dialogues de jeu et les modales partagees deplacent le focus a l'ouverture, le confinent et le restituent a la fermeture. Echap ferme seulement la fenetre au premier plan. Les regles restent accessibles sur mobile; les principales fermetures, commandes de chat et commandes de minuteur mesurent au moins 44 x 44 px.
- Les chiffres des minuteurs restent consultables sans annonce a chaque seconde. Une zone distincte annonce les changements de statut. Les libelles partages suivent la langue FR/EN.
- Une coupure Socket ne demonte plus le challenge ni ses brouillons. Les commandes temps reel concernees sont desactivees hors connexion. L'emetteur commun distingue un envoi effectue d'une commande non envoyee; cela ne constitue pas un accuse de reception serveur.
- Le chat confirme chaque message grace au `client_msg_id` renvoye par le serveur. La saisie reste presente et verrouillee pendant l'envoi, puis s'efface uniquement apres confirmation correspondante. Coupure, rejet ou absence de confirmation apres 10 secondes conservent le brouillon et affichent un echec explicite. Reessayer est manuel, apres reconnexion; aucune retransmission automatique ne risque de dupliquer les messages.
- Phrase mystere et CoPuzzle conservent aussi la selection pendant l'envoi et ne la retirent qu'apres confirmation dans l'etat serveur. Sans confirmation apres 10 secondes, une reprise manuelle est proposee uniquement si la phase et l'affectation permettent encore l'action. Verifiez le plateau avant de renvoyer une action dont l'issue reste incertaine.
- Le quiz distingue une reponse en attente de confirmation d'une reponse acceptee. Seul l'evenement serveur correspondant au participant et a la question confirme l'envoi (l'evenement diffuse a la salle ne contient plus le choix). Un rejet, une coupure ou un delai sans confirmation conservent le choix et permettent une reprise tant que la meme question est ouverte; une nouvelle question annule l'attente precedente.
- Le constructeur et les challenges, y compris le live integre, proposent un apercu repliable en trois phases (preparer, animer, conclure). Il distingue les faits connus des informations non suivies (par exemple, une affectation ne confirme pas la disponibilite individuelle) et renvoie aux conditions propres a chaque challenge. Cet apercu n'ajoute aucune obligation de lancement.
- Les surfaces et textes partages utilisent les tokens du theme sans imposer une couleur a tous les titres des jeux. Le contraste du titre principal des resultats de Pari sur moi est verifie a 4.5:1 minimum en clair et sombre.

Validation: `npm run test:ux:shared`, `npm run test:ux:challenges`, `npm run test:ux:builder`, `npm run test:ux:mission`, `npm run test:ux:vom`, `npm run test:ux:labyrinthe` et `npm run test:ux:quiz`. Le frontend doit etre lance sur le port 3100 avec Chrome disponible. Les suites utilisent des API et Socket.IO simules localement; elles ne certifient pas une session multiutilisateur en production. La suite partagee couvre FR/EN, desktop/mobile, clair/sombre, focus, cibles tactiles, annonces de minuteur, correlation des messages, delai sans confirmation, coupure et reconnexion avec conservation des saisies.

### Labyrinthe des signaux

Les bombes occupent moins de place dans la grille. Le passage de niveau affiche une felicitation et une action Continuer, sans annoncer prematurement une victoire collective. Le tableau de bord facilitateur met les vies restantes en evidence et harmonise la casse des noms. Les messages contextuels (piege, sortie) restent affiches, sans message Bien joue a chaque deplacement.

Les cellules annoncent depart, sortie, position, visites et obstacles deja decouverts, sans reveler les pieges caches. Une legende repliable guide le choix du depart puis les deplacements. Aucune mecanique du backlog n'est ajoutee.

Le labyrinthe a une seule case de depart. Tant que le joueur doit la choisir (au debut, puis apres chaque bombe), un bandeau au-dessus de la grille lui demande de cliquer sur la case de depart qui clignote. Le joueur peut revenir sur ses pas : une case deja visitee est un deplacement normal et la trace reste coloree. Une impasse ne coute donc plus de vie, seulement du temps; seules les bombes font perdre une vie. Le bilan de fin n'affiche plus de compteur de cases parcourues (il n'entrait pas dans le score).

Validation: `npm run test:ux:labyrinthe` avec le frontend sur le port 3100 et Chrome disponible. Les reponses API et Socket.IO sont simulees localement.

### Pari sur moi

Le bareme est presente en lignes courtes avec icones; les points du poseur restent explicites. Le resultat met la reponse du joueur et la bonne reponse avant le score total, avec un etat hors delai distinct. Les cartes de resultat ont des badges contrasts en modes clair et sombre et les noms sont harmonises. L'interface suit la langue choisie (FR/EN).

Le nom de reference est Pari sur moi (Bet on me! en anglais). Un statut immediat indique son tour, le vote, l'attente ou la revelation collective; la reponse personnelle reste distincte du resultat collectif.

Les cartes d'affirmation ont une hauteur minimale compacte de 152 px et gardent toutes la meme hauteur, y compris entre les rangees. La grille peut grandir uniformement pour les textes longs sans les tronquer. Le test UX verifie les 14 affirmations en FR/EN sur desktop et mobile, leur hauteur uniforme et l'absence de debordement.

Le vote utilise une seule carte: avatar et nom sont alignes sur une ligne, la question occupe la largeur disponible et les boutons conservent une hauteur tactile de 48 px minimum. Les contours et ombres sont discrets, le classement n'a plus de cadre externe et la colonne du minuteur est resserree. Les noms longs et les choix multiples se replient sans debordement sur mobile.

Validation: `npm run test:ux:vom` (frontend sur le port 3100, Chrome disponible), avec API et Socket.IO simules. Le test couvre les votes corrects, incorrects, hors delai, les choix multiples, les vues facilitateur et participant, ainsi que les modes clair/sombre et le contraste des badges (minimum 4.5:1). `node scripts/test-vom-voting-layout.mjs` verifie le vote sur des largeurs de 320 a 1920 px en FR/EN et clair/sombre: alignement avatar/nom, hauteur compacte, cibles tactiles, textes longs et envoi des votes au clavier.

### Mission Critique

Le tableau de bord facilitateur affiche les participants, les taches distinctes placees dans l'equipe, les soumissions et leurs erreurs. La progression individuelle mesure le placement des taches du catalogue, pas leur validation ni leur execution. Les erreurs restent non evaluees avant soumission. Chaque carte propose une timeline repliable. La fenetre d'affectation place la fermeture en haut a droite et signale la phase deja affectee par une coche, un contour et un etat accessible.

Les controles de deplacement/suppression et de fermeture mesurent 44 px; les libelles de taches reviennent a la ligne et suivent le theme. Les onglets acceptent fleches gauche/droite, Home et End. La fenetre d'affectation conserve le focus et le restitue a la fermeture; une seule selection de phase suffit.

Validation: `npm run test:ux:mission` (frontend sur le port 3100, Chrome disponible), avec API et Socket.IO simules, pour les vues facilitateur/participant, les mises a jour temps reel, les affectations de phase et les formats desktop/mobile en clair/sombre.

### Autres corrections du diagnostic des challenges

- Salle secrete: les echecs de synchronisation signalent explicitement que l'etat affiche peut etre obsolete, avec derniere mise a jour et Reessayer. Les reponses invalides sont des erreurs. Pause et reinitialisation restent indisponibles cote serveur et sont expliquees au facilitateur.
- Phrase mystere: libelles et instructions FR/EN; le budget d'indices vient de la configuration ou de l'etat serveur, y compris zero.
- CoPuzzle: a 390 px, la vue facilitateur empile plateau et panneau lateral sans chevauchement. Le retrait d'une piece utilise le bouton de cellule, sans bouton imbrique.
- Lab d'Innovation (2 a 5 participants): l'hote choisit dans la configuration du Session Builder les problemes proposes parmi les 20 du catalogue (au moins 4; 12 par defaut, couvrant les 7 categories). 9 etapes chronometrees pilotees par le serveur, entierement a l'ecrit (choix de 3 problemes max parmi 20; argumentaire: chacun ecrit en meme temps pourquoi il a choisi chaque probleme, enregistre automatiquement; lecture: tous les arguments, regroupes par probleme avec leur auteur; vote a 3 points; 2 solutions anonymes max avec une justification optionnelle; lecture des solutions et justifications; vote sans pouvoir voter pour soi; etapes de deploiement; fusion par l'hote). Les arguments et justifications restent caches jusqu'a l'etape de lecture; une lecture sans aucun argument est sautee; chaque participant peut finir une etape plus tot avec J'ai termine / J'ai lu. Egalite: une rediscussion, un second vote, puis l'hote tranche (fusion possible pour les solutions), tirage au sort sans decision. Le chrono affiche l'etape en cours; l'hote peut passer a la suite ou ajouter 1 min. Les choix et les points restent caches jusqu'a la cloture. Le debrief commence par la decision (probleme et solution retenus, avec la justification), puis les chiffres cles (etapes, budget, risques, parties prenantes, participation), nos recommandations (approche inspiree de l'ISO, du PMBOK, du Lean... et points de vigilance du plan), le parcours de decision (points recus au premier vote par chaque probleme et chaque solution, avec les arguments), le plan et 3 indicateurs d'equipe (cohesion, communication, leadership partage) avec leur calcul detaille et une piste; ces indicateurs sont collectifs, jamais individuels. La fiche reste copiable; l'hote peut en plus exporter un rapport mis en page (problemes choisis et arguments, solutions proposees et justifications, plan, recommandations, indicateurs) a enregistrer en PDF depuis la fenetre d'impression du navigateur.
- Pixel Architect: le modele propose par defaut est Pont croise (Session Builder, catalogue et repli du runtime). La palette de couleurs reste affichee dans l'espace de build sur toutes les largeurs : sur mobile et tablette (980 px maximum), elle passe sous le selecteur de couche, avec des pastilles de 32 px sur telephone, au lieu d'etre cachee derriere un bouton flottant.
- Pixel Architect: en replication, seules les couches du modele ou contenant deja des cubes sont affichees (Tour Signal: 1 a 4; Pont croise: 1 a 5). Le mode creatif conserve toutes les couches. Le selecteur de couche active et son badge de progression comptent les couches affichees, en clair comme en sombre. Sur mobile (640 px maximum), seule la couche active est visible, avec precedent/suivant et selection directe. Quand la zone de construction fait moins de 560 px de large sur un ecran plus grand (par exemple la vue Cote a cote de /demo), la couche active occupe toute la largeur et les autres couches deviennent des apercus cliquables en dessous. La suppression d'une couche ou de toute la construction partagee demande confirmation. Sans WebGL, les apercus 3D ne provoquent pas d'erreur non geree et les grilles 2D restent utilisables. Validation: `node scripts/test-pixel-cross-bridge-ux.mjs` (frontend sur le port 3100, Chrome disponible).

Validation: `npm run test:ux:challenges` et `npm run test:ux:challenges:no-webgl`, plus `npm run test:ux:mission`, `npm run test:ux:labyrinthe`, `npm run test:ux:vom` et `npm run test:ux:quiz`. Frontend sur le port 3100 et Chrome requis; URL configurable avec `SMOKE_FRONTEND_URL`. Les deux nouvelles suites utilisent les constructeurs d'etat purs du dossier voisin `../backend` (sans demarrer le serveur backend) et couvrent FR/EN, desktop/mobile, des mesures de dimensions, les actions Socket.IO et les erreurs REST. Le test sans WebGL force son indisponibilite pour les participants et facilitateurs, et verifie le placement 2D. Toutes les API sont simulees localement: ces tests ne certifient pas une partie multiutilisateur avec le backend reel. Le contrat des noms par defaut et la conservation des titres personnalises sont verifies dans le backend avec `npm test -- --runInBand tests/challenge_engine_contract.test.js`. Aucun catalogue existant en base n'est reecrit par ces changements.

## Quick links

- Setup local: section `Setup local`
- Scripts smoke: section `Scripts`
- Workflow livraison: `../docs/process/FEATURE_TO_PROD_FLOW.md`
- Checklist release: `../docs/checklists/RELEASE_CHECKLIST_PRE_MAIN.md`
- README global: `../README.md`

## 1) Portee couverte

Routes principales migrees:

- `/`
- `/login`
- `/signup`
- `/contact`
- `/home`
- `/session-builder`
- `/session-live/[sessionId]`
- `/session-results/[sessionId]`
- `/participant`
- `/admin`
- `/mentions-legales`
- `/confidentialite` (l'ancienne URL `/politique-confidentialite`, avec ou sans prefixe de langue, redirige en 308)

## 2) Setup local

```bash
cd frontend-next
npm install
cp .env.local.example .env.local
npm run dev
```

- URL locale: `http://localhost:3100`

Variables importantes:

- `NEXT_PUBLIC_API_BASE`
- `NEXT_PUBLIC_API_URL` (alias accepte, normalise vers la meme logique que `NEXT_PUBLIC_API_BASE`)
- `BACKEND_ORIGIN` (obligatoire hors dev, cible rewrite Next.js vers backend actif)
- `PREVIEW_BACKEND_ORIGIN` (optionnel, fallback Vercel preview vers Railway dev)
- `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` ou `NEXT_PUBLIC_POSTHOG_KEY` (optionnel, cle publique `phc_...` : active PostHog frontend apres consentement ; sans elle, aucun evenement navigateur n'est envoye)
- `NEXT_PUBLIC_POSTHOG_HOST` (optionnel, defaut `https://us.i.posthog.com`, doit correspondre a la region du projet PostHog, ici les Etats-Unis ; l'interface PostHog associee est derivee automatiquement)
- Les variables `NEXT_PUBLIC_*` sont figees au build : apres un ajout ou une modification dans Vercel, redeployer. PostHog ignore les navigateurs automatises (headless), y compris les tests Playwright.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (optionnel, active Google Analytics 4 pageview)
- `NEXT_PUBLIC_GTM_ID` (optionnel, injecte Google Tag Manager sur toutes les pages)
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (optionnel, ex. `teamblender.io` : active Plausible, mesure d'audience sans cookie ni consentement, sur les pages publiques uniquement ; script et evenements passent par `/pa/*` sur notre domaine ; desactive en preview)
- `NEXT_PUBLIC_ENABLE_CHALLENGES_MOCK_DATA` (optionnel, `true` pour activer le fallback mock du catalogue challenges en dev)
- `NEXT_PUBLIC_LANDING_CMS_STRICT` (optionnel, `true` pour activer l'audit runtime de couverture CMS sur la home)
- `SMOKE_FRONTEND_URL`
- `SMOKE_BACKEND_URL`

## 3) Scripts

```bash
npm run dev
npm run build
npm run build:clean
npm run test:unit:build
npm run start
npm run test:smoke
npm run test:smoke:manager
npm run test:smoke:participant
npm run test:smoke:session-builder
npm run test:smoke:login
npm run test:smoke:preview
npm run check:typography
```

- `npm run check:typography` verifie la checklist typographie du modele de PR : les polices viennent des tokens `--font-ui` / `--font-display` (`app/styles/01-tokens-and-themes.css`), sans « Inter » ni « Roboto » en dur ni `font-family` hors token (polices monospace et rapport telechargeable du Lab exceptes).
- Bandeau cookies dans les tests UX : il ne s'affiche que si un outil de mesure est configure (`hasTrackingStackConfigured`), ce qui n'est pas le cas en local ni en CI. Les scripts le ferment avec `dismissCookieBanner(page)` (`scripts/helpers/cookie-banner.mjs`), qui ne fait rien s'il est absent.

### Build de production et caches

- Le build utilise `tsconfig.build.json`, qui herite de `tsconfig.json` et exclut
  les types generes de `.next/dev`. La configuration de developpement conserve
  ces types pour Next.js et l'editeur. Les controles TypeScript restent actifs.
- `npm run build:clean` supprime uniquement `.next` et les caches TypeScript
  du projet, puis lance le build de production. Arreter le serveur Next.js
  avant cette commande ; ne pas lancer dev et build simultanement dans le meme
  dossier, car Next.js regenere aussi `next-env.d.ts`.
- `next-env.d.ts` et les fichiers `*.tsbuildinfo` sont generes et ignores par Git.
- `npm run test:unit:build` verifie l'isolation des types de production, les
  configurations dev/build et le nettoyage idempotent sur un dossier temporaire.

## 4) Runbook go-live (resume)

### CI frontend

- Le workflow `.github/workflows/ci.yml` s'execute sur les push et pull requests
  vers `main`, sur Node.js 24 avec installation reproductible par `npm ci`.
- Le controle `build` exige, dans cet ordre : lint sans avertissement,
  verification FR/EN, tests unitaires et build de production propre.
  Tout echec bloque le job ; aucun serveur backend ni secret de production
  n'est necessaire.
- Le lint conserve les regles partagees existantes dans une configuration locale
  autonome : un checkout du seul depot frontend suffit.
- Configurer `build` comme controle requis dans la protection de `main`,
  avec branche a jour obligatoire, pour bloquer les merges en cas d'echec.
  Les tests navigateur et les parcours avec backend reel restent des
  validations de release distinctes, non couverts par ce job.

1. Verifier variables de production (frontend + backend).
2. Lancer localement `npm run test:smoke` puis `npm run build`.
3. Deployer sur Vercel (`main`).
4. Pointer `NEXT_PUBLIC_API_BASE` vers l'API de production.
5. Verifier parcours manager, participant, admin.
6. Surveiller les logs backend apres release.

## 5) No-Go immediate (exemples)

- erreur 5xx sur endpoints critiques,
- regression session live / challenge actif,
- redirection inattendue apres login,
- rollback impossible vers le commit precedent stable.

## 6) Liens utiles

- README global: `../README.md`
- Index docs: `../docs/README.md`
- Backend API: `../backend/README.md`
- Workflow livraison: `../docs/process/FEATURE_TO_PROD_FLOW.md`
- Checklist release: `../docs/checklists/RELEASE_CHECKLIST_PRE_MAIN.md`

## 7) SEO et moteurs IA

- Les metadonnees SEO publiques sont centralisees dans `lib/seo.js` (titres, descriptions, canonical et hreflang FR/EN).
- Les pages publiques indexables exposees dans le sitemap sont:
  - `/fr/`, `/en/`
  - `/fr/pricing`, `/en/pricing`
  - `/fr/contact`, `/en/contact`
  - `/fr/team-building`, `/en/team-building`
  - `/fr/team-building/a-distance`, `/en/team-building/remote`
  - `/fr/team-building/hybride`, `/en/team-building/hybrid`
  - `/fr/team-building/onboarding`, `/en/team-building/onboarding`
  - `/fr/team-building/idees-a-distance`, `/en/team-building/remote-ideas`
  - `/fr/team-building/brise-glace-reunion`, `/en/team-building/meeting-icebreakers`
  - `/fr/team-building/gratuit`, `/en/team-building/free`
  - `/fr/team-building/seminaire`, `/en/team-building/company-offsite`
  - `/fr/team-building/moment-court`, `/en/team-building/short-session`
  - catalogue des défis : `/fr/defis`, `/en/team-challenges`, puis une page par défi (`/fr/defis/<slug>`, `/en/team-challenges/<slug>`)
- Les espaces prives (manager, participant, admin, session live, resume, etc.) sont non indexables via metadonnees et robots.
- Les URL publiques sans prefixe de langue redirigent en 308 vers leur URL francaise canonique (`/fr/...`); les variantes `/en/...` restent servies comme pages indexables distinctes.
- Certaines URL sont traduites (`LOCALIZED_PATHS` dans `lib/i18n/routing.js`) : le code utilise le chemin interne (`/team-building/a-distance`) et `withLocalePath` produit l'URL de la langue (`/en/team-building/remote`). L'ancienne URL anglaise redirige en 308 vers la nouvelle (`proxy.js`).
- Catalogue public des défis (`app/defis`, `components/ChallengeCatalog.js`) : la liste et les slugs par langue sont dans `lib/i18n/challengeCatalogPaths.js` ; le nom, l'objectif, le nombre de joueurs et le déroulé viennent de `challengeRules` (mêmes textes que la présentation animateur), le texte éditorial (présentation, compétences, cas d'usage, métadonnées SEO) du dictionnaire `challengeCatalog`. Aucune durée par défi n'est affichée tant qu'elle n'est pas fournie par le moteur. Le hub publie un `ItemList`, chaque défi un `Game` (joueurs min/max) et un fil d'Ariane Accueil > Défis > défi. Liens depuis le menu, le pied de page et la section défis de l'accueil.
- En environnement preview Vercel, l'indexation est desactivee (`robots.txt` global + sitemap vide).
- Un endpoint `llms.txt` est expose (`/llms.txt`) pour aider les outils IA a decouvrir les pages publiques et leur contexte. Il donne aussi des faits cles en anglais : fonctionnement, duree des defis, langues, contact, offres (grille de `lib/pricingFallbackPlans.js`) et exemples de defis de l'accueil. `/llms-full.txt` en donne le texte integral (guides, defis, FAQ). Les robots IA autorises sont listes dans `lib/seo.js`.
- Chaque page publique a une image de partage dans sa langue (`/social-preview/<langue>.png`, rendue par `lib/socialPreview.js`) ; `/opengraph-image` reste l'image par defaut des pages privees.
- Des donnees structurees JSON-LD sont servies:
  - globales (`Organization`, `WebSite`, `SoftwareApplication`, `WebPage`/`ContactPage`, `BreadcrumbList`) dans le layout;
  - specifiques FAQ (`FAQPage`) sur les pages guide Team Building;
  - offres (`Offer`) sur `/pricing`, construites a partir des plans affiches et rattachees au `SoftwareApplication` par son `@id`.
- Le bloc `Organization` donne l'adresse de contact (`contactPoint`).
- Guides longs (idees a distance, brise-glace en reunion, team building gratuit, seminaire) : plus de 1 200 mots en FR et EN, texte dans les dictionnaires (zone `teamBuildingGuides`, slugs et URL traduites dans `lib/i18n/teamBuildingGuidePaths.js`). Une reponse directe de 70 mots au plus s'affiche sous le H1 (et sert de description a l'`Article`), puis des sections ; un element qui cite un defi renvoie vers sa fiche du catalogue. Les durees, limites et prix cites doivent rester alignes sur les fiches defis et la page Tarifs.
- Les guides exposent aussi un `Article` relie a la page, avec titre, langue, auteur organisationnel et sujets (`keywords`) coherents avec le contenu. Aucune date, note ou statistique artificielle n'est ajoutee.
- Les expressions recherchees (organiser un team building, challenges entre equipes, team building a distance, onboarding) sont reparties selon le sujet de chaque page dans les titres, descriptions et donnees structurees FR/EN. Les questions du guide general apportent des reponses directement consultables.
- Aucun bloc de texte cache ni bourrage de mots-cles : les sujets JSON-LD ne sont pas affiches comme une liste dans l'interface. La balise `meta keywords`, ignoree par Google, n'est pas utilisee. Ces informations ne garantissent ni classement, ni resultat enrichi, ni citation par une IA.
- Validation : `npm run test:unit:seo` couvre les metadonnees FR/EN, les sujets, les articles et l'exclusion des pages privees et previews. `npm run test:smoke:seo` (frontend demarre, Chrome disponible, `SMOKE_FRONTEND_URL` facultatif) controle les pages publiques sans JavaScript, la concordance FAQ/HTML, le sitemap, `llms.txt`, les images de partage, la redirection des anciennes URL anglaises, le H1 unique de `/demo`, les offres de `/pricing` et les guides inconnus en 404.
