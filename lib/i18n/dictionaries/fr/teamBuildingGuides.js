// Guides longs /team-building/<slug> (slugs et URL traduites : lib/i18n/teamBuildingGuidePaths.js).
// `answer` : réponse directe affichée sous le H1. `sections[].items[].challenge` : clé du défi (lien vers sa fiche).
// Rester factuel : durées, limites et prix doivent correspondre aux fiches défis et à la page Tarifs.
const teamBuildingGuides = {
  remoteIdeas: {
    seoTitle: '15 idées de team building à distance pour équipes en télétravail',
    description: 'Idées de team building à distance testables dès cette semaine : brise-glace, jeux collaboratifs en ligne, escape game, quiz, ateliers et rituels pour équipes en télétravail.',
    keywords: ['idées team building à distance', 'activités team building en ligne', 'jeux team building télétravail', 'team building virtuel'],
    title: 'Idées de team building à distance : 15 activités pour équipes en télétravail',
    answer: 'Les meilleures idées de team building à distance sont des activités courtes où chacun doit contribuer : un brise-glace de 10 minutes en début de réunion, un jeu collaboratif en ligne de 15 à 35 minutes (puzzle, escape game, quiz), un atelier de décision en équipe ou un rituel régulier. Choisissez-les selon votre objectif et le temps disponible, puis terminez par un court débrief.',
    sections: [
      {
        title: 'Avant de choisir : trois questions à se poser',
        paragraphs: [
          'Une activité à distance réussie ne dépend pas d’abord du jeu choisi, mais de l’objectif. Une équipe qui vient de se former n’a pas les mêmes besoins qu’une équipe soudée qui veut simplement souffler après une période chargée.',
          'Posez-vous trois questions. Que voulez-vous provoquer : faire connaissance, mieux communiquer, décider ensemble ou simplement partager un bon moment ? De combien de temps disposez-vous : 10 minutes en début de réunion, une demi-heure, ou un créneau plus long ? Combien de personnes participent : une équipe de 5, un service de 30, ou plusieurs équipes en parallèle ?',
          'Les réponses orientent le format. Pour 10 minutes, préférez un brise-glace sans outil. Pour 20 à 30 minutes, un défi collaboratif en ligne fonctionne bien. Pour un groupe de plus de 6 personnes, prévoyez plusieurs équipes : la plupart des jeux collaboratifs se jouent mieux à 4 qu’à 12.',
        ],
      },
      {
        title: 'Idées rapides, sans outil (5 à 15 minutes)',
        paragraphs: ['Ces activités se lancent dans n’importe quel outil de visioconférence. Elles conviennent au début d’une réunion d’équipe ou à un point hebdomadaire.'],
        items: [
          { title: '1. La photo du bureau', text: 'Chacun montre un objet visible depuis son poste de travail et explique en une phrase pourquoi il est là. Simple, personnel sans être intrusif, et utile pour une équipe qui ne se voit jamais en présentiel.' },
          { title: '2. Deux vérités, un mensonge', text: 'Une personne annonce trois affirmations sur elle-même, les autres devinent laquelle est fausse. Le format se joue à l’oral ; il existe aussi en version jeu en ligne avec vote et points (voir « Pari sur moi » plus bas).' },
          { title: '3. La météo de l’équipe', text: 'Chacun décrit son état du jour avec une image météo (« éclaircies », « brouillard ») et une phrase. En deux minutes, le manager perçoit l’ambiance sans organiser de tour de table formel.' },
          { title: '4. Le mot de la semaine', text: 'Chaque participant résume sa semaine en un mot, puis une ou deux personnes développent. Pratique pour lancer une rétrospective ou un point du vendredi.' },
          { title: '5. Le défi des points communs', text: 'En sous-groupes de 3 ou 4, les participants ont 5 minutes pour trouver trois points communs inattendus. Chaque groupe partage le plus surprenant au retour en plénière.' },
        ],
      },
      {
        title: 'Jeux collaboratifs en ligne (15 à 35 minutes)',
        paragraphs: [
          'Pour aller au-delà de la discussion, rien ne remplace un défi où l’équipe doit vraiment se coordonner. Les défis TeamBlender se jouent dans le navigateur, sans installation, par équipes de 2 à 6 joueurs ; l’animateur les lance et les pilote en direct. Voici ceux qui fonctionnent particulièrement bien à distance.',
        ],
        items: [
          { title: '6. CoPuzzle', challenge: 'copuzzle', text: 'Un puzzle à reconstituer à plusieurs en temps réel. Chaque joueur a son propre lot de pièces et toute l’équipe voit le plateau : il faut annoncer ses intentions et éviter les doublons. Comptez 15 à 20 minutes.' },
          { title: '7. Salle Secrète', challenge: 'escapeRoom', text: 'Un escape game en ligne : l’équipe analyse des énigmes, partage ses hypothèses dans le chat et valide une réponse commune avant la fin du chrono. Idéal pour une équipe qui aime réfléchir ensemble.' },
          { title: '8. The Quiz', challenge: 'theQuiz', text: 'Un quiz en direct avec un classement après chaque question. Le format le plus simple pour démarrer, y compris avec des participants peu habitués aux jeux en ligne.' },
          { title: '9. Phrase Mystère', challenge: 'phraseMystere', text: 'Chaque joueur ne voit qu’une partie des mots et certaines options sont des leurres : l’équipe doit mettre ses informations en commun pour reconstituer la phrase. Un excellent support pour parler de partage d’information.' },
          { title: '10. Labyrinthe des Signaux', challenge: 'labyrintheSignals', text: 'Trois niveaux de labyrinthe à franchir ensemble en évitant bombes et pièges, avec un score collectif. Il oblige à se coordonner et à communiquer clairement les déplacements.' },
          { title: '11. Mots croisés Live', challenge: 'crossword', text: 'Une grille commune à compléter en direct : le premier qui trouve un mot marque le point, et les lettres révélées aident tout le monde. Une bonne option pour une pause détente.' },
        ],
      },
      {
        title: 'Ateliers pour décider ou innover ensemble (25 à 35 minutes)',
        paragraphs: ['Certaines équipes préfèrent une activité qui ressemble à leur travail réel. Ces formats créent de la cohésion tout en produisant quelque chose d’utile pour la discussion.'],
        items: [
          { title: '12. Mission Critique', challenge: 'missionCritique', text: 'Chaque joueur construit une timeline de projet sans voir celles des autres ; le plan d’équipe les réunit phase par phase. Il faut argumenter, respecter les dépendances et prioriser sous la pression du temps.' },
          { title: '13. Lab d’Innovation', challenge: 'labInnovation', text: 'L’équipe choisit un problème, propose des solutions anonymes, vote, puis construit un plan de déploiement. Comptez 25 à 35 minutes ; c’est le format idéal pour une équipe qui aime débattre.' },
          { title: '14. Pixel Architect', challenge: 'pixelArchitect', text: 'L’équipe analyse un modèle, se répartit les rôles et construit la structure demandée avant la fin du chrono. Un défi qui fait émerger rapidement qui prend l’initiative et comment le groupe s’organise.' },
        ],
      },
      {
        title: 'Faire connaissance quand on ne se croise jamais',
        paragraphs: ['Pour une équipe nouvellement constituée ou un onboarding à distance, misez sur des formats qui font parler des personnes plutôt que des tâches.'],
        items: [
          { title: '15. Pari sur moi', challenge: 'pariSurMoi', text: 'Le principe de deux vérités et un mensonge, en jeu en ligne : à chaque tour, un joueur choisit une affirmation sur lui-même et les autres votent pour dire si elle est vraie ou bluffée. Le poseur marque un point s’il trompe quelqu’un.' },
        ],
        after: ['Associez ce type de jeu à un défi de coordination comme CoPuzzle : le premier fait parler, le second fait collaborer. En 45 minutes, une nouvelle équipe a partagé quelques anecdotes et vécu une première réussite collective.'],
      },
      {
        title: 'Organiser la session : le déroulé type',
        ordered: true,
        items: [
          { title: 'Préparer (la veille)', text: 'Choisissez un ou deux défis dans le Session Builder, vérifiez leurs règles et prévoyez le lien de visioconférence. Envoyez le créneau en précisant qu’aucune installation n’est nécessaire.' },
          { title: 'Ouvrir (5 minutes)', text: 'Lancez la visioconférence, partagez le lien et le code de la session, attendez que tout le monde ait rejoint. Annoncez l’objectif et la durée.' },
          { title: 'Jouer (15 à 35 minutes par défi)', text: 'Expliquez les règles à voix haute avant de lancer le défi. Pendant le jeu, restez disponible pour les questions techniques plutôt que de commenter chaque action.' },
          { title: 'Débriefer (10 minutes)', text: 'Appuyez-vous sur la synthèse de fin de session et posez trois questions : qu’est-ce qui a bien fonctionné, qu’est-ce qui nous a ralentis, que retient-on pour nos réunions ? Notez une pratique concrète à essayer.' },
        ],
      },
      {
        title: 'Les erreurs qui font échouer un team building à distance',
        paragraphs: [
          'Enchaîner trop d’activités : deux défis et un vrai débrief valent mieux que cinq jeux sans échange. Imposer la caméra : proposez-la, sans en faire une condition. Choisir un créneau en fin de journée le vendredi : la participation baisse et l’énergie aussi.',
          'Transformer les scores en évaluation : les résultats servent à discuter de la façon dont l’équipe a coopéré, pas à classer les personnes. Enfin, organiser un seul événement par an : à distance, le lien se crée surtout par la régularité. Un moment de 20 à 30 minutes chaque mois a souvent plus d’effet qu’un grand événement annuel.',
        ],
      },
    ],
    faq: [
      { question: 'Quelle activité choisir pour un premier team building à distance ?', answer: 'Commencez par un format simple et court : un brise-glace de 5 minutes, puis un quiz ou un puzzle collaboratif d’environ 20 minutes. Gardez 10 minutes de débrief. Vous pourrez proposer des défis plus exigeants une fois l’équipe à l’aise avec le format.' },
      { question: 'Combien de temps doit durer un team building en ligne ?', answer: 'Entre 30 et 60 minutes au total suffit dans la plupart des cas. Les défis TeamBlender durent 15 à 35 minutes selon le format, auxquels s’ajoutent quelques minutes pour présenter les règles et pour le débrief.' },
      { question: 'Combien de participants pour un jeu collaboratif en ligne ?', answer: 'Les défis TeamBlender se jouent par équipes de 2 à 6 joueurs, idéalement 4. Pour un groupe plus large, l’animateur répartit les participants en plusieurs équipes qui jouent en même temps.' },
      { question: 'Faut-il une visioconférence en plus de la plateforme ?', answer: 'Oui. Les participants rejoignent les défis dans leur navigateur, mais TeamBlender ne remplace pas votre outil de visioconférence : gardez-le ouvert pour les échanges oraux.' },
      { question: 'Peut-on tester avant d’organiser une vraie session ?', answer: 'Oui. La démo interactive se parcourt sans inscription, et l’offre Essai permet d’organiser jusqu’à 5 sessions gratuites pendant 30 jours, sans carte bancaire. Les conditions à jour sont sur la page Tarifs.' },
    ],
  },
  meetingIcebreakers: {
    seoTitle: 'Brise-glace pour réunion : 12 idées rapides en présentiel ou en visio',
    description: 'Des brise-glace pour réunion qui prennent 2 à 15 minutes : questions, mini-jeux et activités collaboratives pour démarrer une réunion d’équipe en présentiel ou à distance.',
    keywords: ['brise-glace réunion', 'ice breaker réunion', 'brise-glace visio', 'animation début de réunion', 'icebreaker équipe'],
    title: 'Brise-glace pour réunion : 12 idées pour lancer vos réunions d’équipe',
    answer: 'Un bon brise-glace de réunion dure 2 à 10 minutes, donne la parole à chaque participant et prépare le sujet de la réunion. Pour une réunion courte, posez une question rapide (météo de l’humeur, mot de la semaine). Pour un atelier ou une réunion d’équipe plus longue, prévoyez un mini-jeu comme « deux vérités, un mensonge » ou un quiz en ligne de 15 minutes.',
    sections: [
      {
        title: 'À quoi sert un brise-glace en réunion ?',
        paragraphs: [
          'Un brise-glace n’est pas un jeu pour le plaisir du jeu. En début de réunion, il sert à trois choses : faire parler chaque personne une première fois, ce qui facilite ses interventions suivantes ; faire passer l’équipe de ses tâches en cours à un sujet commun ; et, à distance, vérifier que micros et caméras fonctionnent avant d’aborder l’essentiel.',
          'Le bon brise-glace est donc proportionné : deux minutes pour un point d’équipe de 30 minutes, dix minutes pour un atelier d’une demi-journée. S’il dépasse ce temps, il devient une activité de team building à part entière, ce qui est très bien, mais mérite alors son propre créneau.',
        ],
      },
      {
        title: 'Brise-glace express (2 à 5 minutes)',
        paragraphs: ['Parfaits pour une réunion hebdomadaire ou un point projet. Une question, un tour rapide, et on entre dans le sujet.'],
        items: [
          { title: '1. La météo de l’humeur', text: 'Chacun décrit son état du jour avec une image météo et une phrase. Le manager perçoit l’énergie du groupe avant de commencer.' },
          { title: '2. Le mot de la semaine', text: 'Un mot par personne pour résumer sa semaine. Rapide, même à 12 participants, et souvent révélateur de la charge de travail.' },
          { title: '3. Une victoire récente', text: 'Chacun partage une réussite, même petite, depuis la dernière réunion. Un bon moyen d’installer un ton positif avant de parler des problèmes.' },
          { title: '4. La question du jour', text: 'Une question légère et différente chaque semaine : « la meilleure application que vous utilisez », « le dernier livre qui vous a marqué ». Gardez une liste pour ne pas improviser.' },
        ],
      },
      {
        title: 'Brise-glace pour mieux se connaître (5 à 10 minutes)',
        paragraphs: ['Utiles quand l’équipe accueille de nouveaux membres ou réunit des personnes qui travaillent peu ensemble.'],
        items: [
          { title: '5. Deux vérités, un mensonge', text: 'Une personne annonce trois affirmations sur elle-même, le groupe devine la fausse. Le jeu « Pari sur moi » en reprend le principe en ligne, avec un vote chronométré et des points.', challenge: 'pariSurMoi' },
          { title: '6. Les points communs', text: 'En binômes ou trinômes, trouvez trois points communs inattendus en trois minutes. En visio, utilisez les salles de sous-groupes.' },
          { title: '7. L’objet sur le bureau', text: 'Chacun présente un objet à portée de main et son histoire. Particulièrement efficace en visioconférence, où chacun est chez soi.' },
          { title: '8. Mon rôle en une phrase', text: 'Dans une réunion transverse, chacun explique en une phrase ce qu’il fait et ce qu’il attend de la réunion. Moins ludique, mais très utile pour cadrer.' },
        ],
      },
      {
        title: 'Brise-glace ludiques pour une réunion d’équipe plus longue (15 à 20 minutes)',
        paragraphs: [
          'Pour un séminaire, un atelier de travail ou une réunion mensuelle, un mini-jeu collaboratif crée de l’énergie et un premier succès collectif. Avec TeamBlender, les participants rejoignent depuis leur navigateur avec un lien ou un code, sur ordinateur ou smartphone ; rien à installer.',
        ],
        items: [
          { title: '9. The Quiz', challenge: 'theQuiz', text: 'Un quiz en direct, avec classement après chaque question. Le plus simple à lancer en début de réunion.' },
          { title: '10. CoPuzzle', challenge: 'copuzzle', text: 'Un puzzle collaboratif en temps réel, en 15 à 20 minutes. Il oblige à se coordonner dès les premières secondes : parfait avant une séance de travail en équipe.' },
          { title: '11. Mots croisés Live', challenge: 'crossword', text: 'Une grille commune à remplir ensemble, le premier qui trouve un mot marque le point. Détendu, sans pression.' },
          { title: '12. Phrase Mystère', challenge: 'phraseMystere', text: 'Chaque joueur ne voit qu’une partie des mots : l’équipe doit partager ses informations pour reconstituer la phrase. Un bon prélude à une réunion sur la communication ou l’organisation.' },
        ],
      },
      {
        title: 'Brise-glace en visio : les adaptations qui changent tout',
        paragraphs: [
          'À distance, le principal risque est le silence : personne n’ose parler en premier. Désignez l’ordre de passage à l’avance (par exemple l’ordre alphabétique) plutôt que de demander « qui commence ? ». Proposez aussi de répondre dans le chat pour les personnes qui ne peuvent pas activer leur micro.',
          'Gardez des consignes très courtes, écrites dans le chat en plus de l’oral. Et si vous utilisez un jeu en ligne, partagez le lien avant la réunion ou dès son ouverture, pour ne pas perdre cinq minutes en connexions.',
        ],
      },
      {
        title: 'Comment choisir le bon brise-glace',
        paragraphs: [
          'Partez de la durée de la réunion : comptez environ 5 à 10 % du temps total pour le brise-glace. Tenez compte ensuite du niveau de familiarité de l’équipe. Une équipe qui se connaît bien appréciera un défi ou un quiz ; un groupe qui se découvre aura besoin de questions simples et non intrusives.',
          'Faites enfin le lien avec le sujet de la réunion. Avant une rétrospective, « une victoire récente » prépare le terrain. Avant un atelier de priorisation, un défi comme Mission Critique, où l’équipe doit ordonner des tâches ensemble, met tout le monde dans le bon état d’esprit.',
        ],
      },
      {
        title: 'Quel brise-glace pour quel type de réunion ?',
        items: [
          { title: 'Rétrospective ou bilan de projet', text: '« Une victoire récente » ou « le mot du sprint » : chacun se remémore la période écoulée avant d’en parler en détail.' },
          { title: 'Réunion de lancement de projet', text: '« Mon rôle en une phrase » et ce que chacun attend du projet. Les rôles sont clarifiés avant même la première diapositive.' },
          { title: 'Réunion plénière ou réunion de service', text: 'Avec beaucoup de participants, évitez le tour de table : un sondage d’une question dans le chat, ou un quiz en direct où tout le monde répond en même temps.' },
          { title: 'Accueil d’un nouveau collègue', text: '« Deux vérités, un mensonge », en commençant par le manager pour donner le ton, puis le nouvel arrivant s’il le souhaite.' },
          { title: 'Atelier de résolution de problème', text: 'Un défi collaboratif court où l’équipe doit partager l’information, comme Phrase Mystère, met le groupe en mode « on cherche ensemble ».' },
        ],
      },
      {
        title: 'Les pièges à éviter',
        paragraphs: [
          'Évitez les questions trop personnelles (famille, santé, opinions) : personne ne doit se sentir obligé de se dévoiler. Évitez aussi les jeux qui mettent une personne seule en difficulté devant le groupe. Ne laissez pas le brise-glace déborder : s’il plaît, proposez de prolonger lors d’un moment dédié plutôt que d’amputer l’ordre du jour.',
          'Enfin, variez. Le même brise-glace chaque semaine finit par devenir une formalité. Alternez questions express, jeux pour se connaître et, une fois par mois, un défi collaboratif un peu plus long.',
        ],
      },
    ],
    faq: [
      { question: 'Combien de temps doit durer un brise-glace en réunion ?', answer: 'Entre 2 et 10 minutes en général, soit environ 5 à 10 % de la durée de la réunion. Au-delà de 15 minutes, il s’agit plutôt d’une activité de team building à prévoir dans un créneau dédié.' },
      { question: 'Quel brise-glace pour une réunion en visioconférence ?', answer: 'Choisissez une activité où l’ordre de passage est fixé à l’avance, comme la météo de l’humeur ou l’objet sur le bureau. Pour un format plus ludique, un quiz ou un puzzle collaboratif en ligne se rejoint depuis le navigateur pendant la visio.' },
      { question: 'Quel brise-glace quand les participants ne se connaissent pas ?', answer: 'Privilégiez des questions simples et non intrusives (mon rôle en une phrase, les points communs) ou un jeu comme « deux vérités, un mensonge ». Évitez les questions personnelles et laissez la possibilité de passer son tour.' },
      { question: 'Faut-il rendre le brise-glace obligatoire ?', answer: 'Invitez tout le monde, mais laissez toujours la possibilité de passer son tour. Un brise-glace sert à faciliter la prise de parole, pas à mettre quelqu’un sous pression. Choisissez des questions auxquelles chacun peut répondre sans se dévoiler, et gardez un ton léger pour que la participation reste naturelle.' },
      { question: 'Peut-on utiliser un défi TeamBlender comme brise-glace ?', answer: 'Oui, pour une réunion ou un atelier assez long : les défis durent 15 à 35 minutes selon le format. Pour une réunion courte, préférez une question express de 2 à 5 minutes.' },
    ],
  },
  free: {
    seoTitle: 'Team building gratuit : idées et outils pour organiser sans budget',
    description: 'Comment organiser un team building gratuit en entreprise : activités sans budget sur site ou à distance, outils en ligne gratuits, essai de 30 jours et conseils pour une session réussie.',
    keywords: ['team building gratuit', 'team building sans budget', 'jeux team building gratuits', 'team building gratuit en ligne'],
    title: 'Team building gratuit : comment organiser une activité d’équipe sans budget',
    answer: 'Oui, on peut organiser un team building gratuit. Sur site ou à distance, des activités comme un brise-glace, un quiz maison, une rétrospective ludique ou un repas partagé ne coûtent rien. Pour des jeux collaboratifs en ligne prêts à l’emploi, l’offre Essai de TeamBlender est gratuite pendant 30 jours, sans carte bancaire, jusqu’à 20 participants et 5 sessions.',
    sections: [
      {
        title: 'Ce qu’un team building gratuit peut (et ne peut pas) apporter',
        paragraphs: [
          'Un team building n’a pas besoin d’un grand budget pour être utile. Ce qui crée de la cohésion, c’est le fait de réussir quelque chose ensemble, de mieux connaître ses collègues et de prendre le temps d’en parler. Ces ingrédients ne coûtent rien.',
          'En revanche, un team building gratuit demande du temps de préparation et une personne pour animer. Comptez une à deux heures pour préparer une activité maison, contre quelques minutes avec un outil prêt à l’emploi. C’est souvent ce temps, plus que l’argent, qui manque aux managers.',
          'Gardez aussi en tête ce que le team building ne fait pas : il ne règle pas un conflit installé, une surcharge de travail ou un problème d’organisation. Il crée des conditions favorables pour en parler. Si l’équipe traverse une période difficile, un débrief honnête après l’activité compte plus que l’activité elle-même.',
        ],
      },
      {
        title: 'Idées de team building gratuit sur site',
        items: [
          { title: 'Le déjeuner partagé', text: 'Chacun apporte un plat. Sans programme, mais en mélangeant les équipes autour des tables. Simple, et souvent l’occasion de conversations qui n’ont jamais lieu au bureau.' },
          { title: 'Le quiz maison', text: 'Préparez 20 questions sur l’entreprise, l’équipe et la culture générale. Formez des équipes mélangées. Prévoyez une heure de préparation pour les questions.' },
          { title: 'La marche d’équipe', text: 'Une promenade de 45 minutes autour du bureau, en binômes qui changent toutes les 15 minutes, avec une question à discuter à chaque changement.' },
          { title: 'La rétrospective ludique', text: 'Revenez sur un projet récent avec un format visuel : chacun place ses moments forts et ses difficultés sur une frise. Gratuit, et utile pour le travail.' },
          { title: 'L’échange de compétences', text: 'Chaque volontaire anime 15 minutes sur un sujet qu’il maîtrise, professionnel ou non. Une bonne façon de découvrir ses collègues autrement.' },
        ],
      },
      {
        title: 'Idées de team building gratuit à distance',
        items: [
          { title: 'Les brise-glace en visio', text: 'La météo de l’humeur, l’objet sur le bureau ou « deux vérités, un mensonge » se jouent dans n’importe quel outil de visioconférence.' },
          { title: 'Le café virtuel', text: 'Un créneau de 20 minutes, sans ordre du jour, avec des salles de sous-groupes de 3 ou 4 personnes tirées au hasard.' },
          { title: 'La chasse au trésor à la maison', text: 'L’animateur annonce un objet (« quelque chose de bleu », « un souvenir de vacances »), le premier à le montrer à la caméra marque un point.' },
          { title: 'Le quiz en visio', text: 'Avec un tableur partagé ou un formulaire gratuit, un quiz maison fonctionne aussi à distance. Il faut seulement prévoir la correction et le décompte des points.' },
        ],
      },
      {
        title: 'Utiliser un outil de team building gratuitement',
        paragraphs: [
          'Les activités maison ont une limite : il faut tout préparer, expliquer les règles, compter les points et animer en même temps. Une plateforme de team building en ligne prend en charge les règles, le chrono, les scores et le récapitulatif ; l’animateur se concentre sur le groupe.',
          'Avec TeamBlender, l’offre Essai est gratuite pendant 30 jours. Elle donne accès à tous les défis, jusqu’à 20 participants et 5 sessions au total, avec une synthèse à la fin de chaque session et un compte manager ou RH. Aucune carte bancaire n’est demandée. Après l’essai, la formule Essentiel coûte 39 € par mois (348 € par an en facturation annuelle) ; la page Tarifs fait foi pour les conditions à jour.',
          'Avant même de créer un compte, la démo interactive permet de parcourir une session complète sans inscription : préparer une équipe, découvrir des défis et consulter un bilan.',
        ],
      },
      {
        title: 'Un programme gratuit d’une heure, clé en main',
        ordered: true,
        items: [
          { title: 'Accueil et brise-glace (10 minutes)', text: 'Un tour de « météo de l’humeur », puis présentation de l’objectif : mieux travailler ensemble, pas désigner un gagnant.' },
          { title: 'Premier défi (20 minutes)', text: 'Un défi de coordination comme CoPuzzle ou Phrase Mystère, joué par équipes de 4. Chacun rejoint depuis son navigateur avec le code de session.' },
          { title: 'Deuxième défi (20 minutes)', text: 'Un défi plus stratégique comme Mission Critique ou Salle Secrète, en changeant la composition des équipes pour mélanger les profils.' },
          { title: 'Débrief (10 minutes)', text: 'À partir de la synthèse de fin de session : ce qui a fonctionné, ce qui a bloqué, une habitude à adopter dans les prochaines réunions.' },
        ],
        after: ['Ce programme tient dans une session de l’offre Essai. En le répétant une fois par mois avec des défis différents, vous utilisez les 5 sessions incluses pour installer un rituel et mesurer l’intérêt de l’équipe avant de décider d’un budget.'],
      },
      {
        title: 'Activité maison ou outil gratuit : comment choisir',
        paragraphs: [
          'Choisissez une activité maison si votre équipe est petite, si vous aimez préparer et animer, et si l’objectif est surtout de passer un bon moment. Un déjeuner partagé ou un quiz maison n’ont pas besoin de plus.',
          'Préférez un outil si vous voulez répéter l’expérience régulièrement, si l’équipe travaille à distance ou en hybride, ou si vous voulez des défis qui obligent vraiment à se coordonner : un puzzle collaboratif ou un escape game en ligne sont difficiles à reproduire avec un tableur. L’outil gère aussi le chrono, les scores et la synthèse, ce qui laisse l’animateur disponible pour observer le groupe.',
          'Dans les deux cas, gardez le même déroulé : un objectif annoncé au début, une ou deux activités, et un débrief de 10 minutes. C’est ce débrief qui transforme un moment agréable en apprentissage pour l’équipe.',
        ],
      },
      {
        title: 'Comment convaincre sa direction quand le budget arrive',
        paragraphs: [
          'Un essai gratuit est aussi un argument. Après quelques sessions, vous disposez de faits concrets : le nombre de participants, leur implication et ce que l’équipe en a retenu lors du débrief. C’est plus convaincant qu’une demande de budget sur le principe.',
          'Comparez aussi le coût avec celui d’un événement ponctuel. Une journée de team building en présentiel mobilise toute l’équipe et un budget important une fois par an. Des moments courts et réguliers entretiennent le lien le reste de l’année et complètent ce temps fort, sans le remplacer.',
        ],
      },
    ],
    faq: [
      { question: 'Existe-t-il un team building en ligne gratuit ?', answer: 'Oui. Les brise-glace et quiz maison se jouent gratuitement en visioconférence. Pour des jeux collaboratifs prêts à l’emploi, l’offre Essai de TeamBlender est gratuite pendant 30 jours : tous les défis, jusqu’à 20 participants et 5 sessions, sans carte bancaire.' },
      { question: 'Que se passe-t-il à la fin de l’essai gratuit ?', answer: 'Aucun paiement n’est déclenché automatiquement, puisque aucune carte bancaire n’est demandée. Pour continuer, vous choisissez une formule payante ; les prix et conditions à jour sont sur la page Tarifs.' },
      { question: 'Combien de participants pour un team building gratuit ?', answer: 'Sans outil, autant que l’animateur peut gérer, idéalement en sous-groupes de 4 à 6. Avec l’offre Essai de TeamBlender, une session réunit jusqu’à 20 participants, répartis en équipes de 2 à 6 joueurs.' },
      { question: 'Faut-il installer quelque chose pour l’essai gratuit ?', answer: 'Non. L’animateur crée un compte, prépare la session dans son navigateur, puis partage un lien ou un code. Les participants rejoignent depuis leur navigateur, sur ordinateur ou smartphone.' },
      { question: 'Quelle est la façon la moins chère d’organiser un team building à distance ?', answer: 'Utilisez votre outil de visioconférence habituel pour les brise-glace et un quiz maison, et privilégiez des moments courts et réguliers plutôt qu’un événement coûteux. Pour des jeux collaboratifs comme un escape game en ligne ou un puzzle partagé, commencez par l’essai gratuit de 30 jours et décidez d’un budget après avoir vu la réaction de l’équipe.' },
      { question: 'Un team building gratuit est-il moins efficace ?', answer: 'Pas nécessairement. L’efficacité dépend surtout de l’objectif, de l’animation et du débrief. Un outil fait gagner du temps de préparation et d’animation, mais une activité maison bien menée peut très bien fonctionner.' },
    ],
  },
  offsite: {
    seoTitle: 'Séminaire d’entreprise : intégrer des activités de team building',
    description: 'Préparer un séminaire d’entreprise avec des activités de team building : objectifs, programme type, défis collaboratifs, équipes hybrides et suivi après l’événement.',
    keywords: ['séminaire d’entreprise team building', 'activités séminaire', 'organiser un séminaire d’équipe', 'animation séminaire entreprise'],
    title: 'Séminaire d’entreprise : intégrer des activités de team building à votre programme',
    answer: 'Pour réussir un séminaire d’entreprise, fixez d’abord un objectif clair (aligner sur une stratégie, intégrer de nouveaux arrivants, relancer la collaboration), puis alternez temps de travail et activités de team building de 20 à 45 minutes. Placez une activité collaborative à l’ouverture, une autre après le déjeuner, et entretenez le lien après le séminaire par des moments courts et réguliers.',
    sections: [
      {
        title: 'Commencer par l’objectif du séminaire',
        paragraphs: [
          'Un séminaire coûte cher en temps : toute une équipe quitte son quotidien pendant une ou plusieurs journées. Pour que ce temps compte, définissez un objectif principal, et un seul. Voulez-vous partager une stratégie et embarquer l’équipe ? Intégrer plusieurs nouvelles recrues ? Réunir deux équipes qui vont désormais travailler ensemble ? Relancer la dynamique après une période difficile ?',
          'Les activités de team building découlent de cet objectif. Pour l’intégration, privilégiez des jeux qui font connaissance. Pour un rapprochement d’équipes, des défis qui obligent à partager l’information. Pour un séminaire stratégique, des ateliers où l’on décide et priorise ensemble.',
          'Écrivez cet objectif en une phrase et partagez-la avec les participants avant le séminaire. Elle sert de boussole pour arbitrer le programme : chaque activité qui n’y contribue pas peut être raccourcie ou supprimée. Elle aide aussi à mesurer, quelques semaines plus tard, si le séminaire a produit l’effet attendu.',
        ],
      },
      {
        title: 'Quelles activités de team building en séminaire ?',
        paragraphs: ['Les formats collaboratifs en petites équipes fonctionnent mieux en séminaire que les grandes compétitions : chacun participe, et les résultats nourrissent la discussion. Voici des défis adaptés selon le moment.'],
        items: [
          { title: 'Pari sur moi', challenge: 'pariSurMoi', text: 'Pour l’ouverture : un jeu vrai ou bluff où chacun choisit une affirmation sur lui-même et les autres votent. Idéal quand des participants se rencontrent pour la première fois.' },
          { title: 'CoPuzzle', challenge: 'copuzzle', text: 'Pour lancer l’énergie : un puzzle collaboratif de 15 à 20 minutes qui oblige à se coordonner tout de suite.' },
          { title: 'Salle Secrète', challenge: 'escapeRoom', text: 'Après le déjeuner : un escape game en ligne qui remobilise l’attention au moment du creux de l’après-midi.' },
          { title: 'Mission Critique', challenge: 'missionCritique', text: 'Avant un atelier de planification : l’équipe reconstitue la timeline d’un projet en respectant les dépendances. Un bon échauffement avant de travailler sur vos vrais projets.' },
          { title: 'Lab d’Innovation', challenge: 'labInnovation', text: 'Pour un séminaire tourné vers l’innovation : choix d’un problème, solutions anonymes, vote et plan de déploiement, en 25 à 35 minutes.' },
        ],
      },
      {
        title: 'Un programme type sur une journée',
        ordered: true,
        items: [
          { title: '9 h 00 : accueil et brise-glace (30 minutes)', text: 'Café, puis un jeu pour faire connaissance en équipes mélangées. Annoncez l’objectif de la journée et le programme.' },
          { title: '9 h 30 : premier temps de travail (2 heures)', text: 'Présentation de la stratégie ou du sujet principal, suivie d’échanges en sous-groupes.' },
          { title: '11 h 30 : défi collaboratif (30 minutes)', text: 'Un défi de coordination en équipes de 4 à 6, suivi d’un débrief de 10 minutes sur la façon dont les équipes se sont organisées.' },
          { title: '14 h 00 : défi de reprise (30 minutes)', text: 'Un escape game ou un quiz pour remobiliser le groupe après le déjeuner.' },
          { title: '14 h 30 : atelier de travail (2 heures)', text: 'Travail sur les actions concrètes, en réutilisant les constats des défis du matin.' },
          { title: '16 h 30 : clôture (30 minutes)', text: 'Engagements de chaque équipe, prochaines étapes et date du prochain rendez-vous d’équipe.' },
        ],
      },
      {
        title: 'Séminaire hybride : inclure les collaborateurs à distance',
        paragraphs: [
          'Il est fréquent qu’une partie de l’équipe ne puisse pas se déplacer. Les défis joués dans le navigateur ont un avantage ici : les participants sur place et à distance rejoignent la même session avec le même code. Formez des équipes mixtes ou, si la qualité du son ne le permet pas, des équipes 100 % sur place et 100 % à distance qui jouent en parallèle.',
          'Prévoyez une visioconférence pour les échanges oraux, testez le micro de la salle depuis un poste distant et répétez à voix haute les consignes. Les personnes à distance doivent pouvoir contribuer aux décisions, pas seulement regarder.',
        ],
      },
      {
        title: 'La logistique à prévoir pour les activités',
        paragraphs: [
          'Chaque participant a besoin d’un ordinateur ou d’un smartphone avec un navigateur et d’une connexion internet. Vérifiez le Wi-Fi du lieu avant le séminaire et prévoyez quelques appareils de secours. Un écran partagé dans la salle aide l’animateur à présenter les règles et le déroulé.',
          'Pensez aussi à l’accessibilité : vérifiez que la salle permet à chacun de voir l’écran partagé et d’entendre les consignes, et proposez un rôle plus discret dans chaque équipe à ceux qui préfèrent contribuer sans être au centre de l’attention. Les défis collaboratifs laissent de la place à différentes façons de participer : certains coordonnent, d’autres analysent ou vérifient les détails.',
          'L’animateur prépare les défis à l’avance dans le Session Builder, puis lance chaque défi au moment prévu. À la fin de la session, il dispose d’une synthèse pour le débrief. Pensez aussi à prévoir des équipes : 4 joueurs par équipe est un bon équilibre, entre 2 et 6 selon les défis.',
        ],
      },
      {
        title: 'Débriefer les activités pendant le séminaire',
        paragraphs: [
          'Une activité sans débrief reste un bon moment ; avec un débrief, elle devient un support pour le travail de la journée. Prévoyez 10 minutes après chaque défi, en équipes puis en plénière.',
          'Trois questions suffisent : comment l’équipe s’est-elle organisée, qu’est-ce qui l’a ralentie, et qu’est-ce que cela dit de notre façon de travailler au quotidien ? La synthèse de fin de session aide à objectiver les échanges, sans transformer les scores en classement des personnes.',
          'Notez les constats sur un tableau visible de tous. Lors de l’atelier de l’après-midi, revenez-y : « ce matin, l’équipe qui a désigné un coordinateur a terminé plus vite ; comment s’organise-t-on pour ce projet ? ». C’est ce lien entre jeu et travail réel qui donne du sens aux activités.',
        ],
      },
      {
        title: 'Après le séminaire : faire durer l’effet',
        paragraphs: [
          'L’énergie d’un séminaire retombe vite si rien ne suit. Un séminaire crée un souvenir fort une ou deux fois par an ; des moments d’équipe courts et réguliers entretiennent le lien le reste de l’année. TeamBlender est conçu pour ce rôle de complément : il ne remplace pas le séminaire, il prolonge ce qu’il a permis.',
          'Fixez avant de partir un rendez-vous mensuel de 30 minutes : un défi, un débrief, et un point sur les engagements pris au séminaire. Les équipes à distance, qui n’ont pas toujours pu venir, y trouvent aussi leur place.',
        ],
      },
    ],
    faq: [
      { question: 'Combien d’activités de team building prévoir dans un séminaire ?', answer: 'Sur une journée, deux à trois activités de 20 à 45 minutes suffisent : une à l’ouverture, une avant ou après le déjeuner, éventuellement une avant la clôture. Le reste du temps est consacré au travail sur l’objectif du séminaire.' },
      { question: 'Peut-on utiliser des jeux en ligne lors d’un séminaire en présentiel ?', answer: 'Oui. Les participants rejoignent les défis TeamBlender depuis leur navigateur, sur ordinateur ou smartphone, avec un lien ou un code. Les équipes peuvent jouer dans la même salle ou mélanger participants sur place et à distance.' },
      { question: 'Combien de participants peuvent jouer en même temps ?', answer: 'Les défis se jouent par équipes de 2 à 6 joueurs, et plusieurs équipes peuvent jouer en parallèle dans la même session. Le nombre total de participants dépend de votre formule : les limites à jour sont sur la page Tarifs.' },
      { question: 'Combien de temps à l’avance préparer les activités ?', answer: 'Choisissez les activités en même temps que le programme, en général quelques semaines avant le séminaire, pour qu’elles servent son objectif. Préparer les défis dans le Session Builder ne prend que quelques minutes : faites-le quelques jours avant, en testant au passage le Wi-Fi du lieu et le son pour les participants à distance.' },
      { question: 'TeamBlender remplace-t-il un séminaire ?', answer: 'Non, il le complète. Le séminaire crée un temps fort ; des moments d’équipe réguliers de 20 à 30 minutes entretiennent ensuite le lien et le suivi des engagements tout au long de l’année.' },
      { question: 'Comment organiser un séminaire avec une partie de l’équipe à distance ?', answer: 'Choisissez des activités jouables dans le navigateur, prévoyez une visioconférence de bonne qualité pour les échanges oraux, testez le son de la salle depuis un poste distant et formez des équipes où les personnes à distance peuvent réellement contribuer.' },
    ],
  },
  shortSession: {
    seoTitle: 'Team building court : un moment d’équipe en moins d’une heure',
    description: 'Organisez un team building court : un défi de 15 à 35 minutes, des règles claires et un débrief rapide, à répéter chaque mois sans bloquer l’agenda.',
    keywords: ['team building court', 'team building en moins d’une heure', 'activité d’équipe rapide', 'moment d’équipe régulier'],
    title: 'Team building court : organiser un moment d’équipe en moins d’une heure',
    answer: 'Un team building court tient en 30 à 60 minutes : quelques minutes pour présenter les règles, un seul défi de 15 à 35 minutes, puis un débrief de 5 à 10 minutes. Préparez la session à l’avance, gardez un objectif unique et répétez le format chaque mois plutôt que d’attendre un grand événement annuel.',
    sections: [
      {
        title: 'Pourquoi un format court fonctionne',
        paragraphs: [
          'Un séminaire ou une journée d’équipe demande des semaines d’organisation et ne revient qu’une ou deux fois par an. Un moment court trouve sa place dans un agenda chargé : il se cale à la place d’une réunion, ne mobilise personne pendant une demi-journée et se répète facilement.',
          'C’est la régularité qui entretient le lien, surtout dans une équipe hybride ou à distance. Un défi de 20 minutes chaque mois donne aux membres de l’équipe l’occasion de collaborer autrement que sur leurs dossiers, sans attendre le prochain grand rendez-vous.',
        ],
      },
      {
        title: 'Tenir dans le créneau',
        paragraphs: ['Réservez le créneau complet et gardez un objectif unique : n’ajoutez pas d’autres points à l’ordre du jour.'],
        items: [
          { title: 'Règles (3 à 5 minutes)', text: 'Partagez le lien et le code de la session, attendez que chacun ait rejoint, puis présentez les règles à voix haute.' },
          { title: 'Défi (15 à 35 minutes)', text: 'La durée dépend du format choisi. Une heure suffit pour la plupart des défis ; un format plus long comme le Lab d’Innovation (25 à 35 minutes) demande de réserver tout le créneau.' },
          { title: 'Débrief (5 à 10 minutes)', text: 'Deux ou trois questions et une action concrète à reprendre dans le travail quotidien.' },
        ],
      },
      {
        title: 'Quels défis pour un moment court ?',
        paragraphs: ['Les défis TeamBlender se jouent dans le navigateur, sans installation, par équipes de 2 à 6 joueurs. Consultez la fiche de chaque défi avant de choisir.'],
        items: [
          { title: 'The Quiz', challenge: 'theQuiz', text: 'Le format le plus simple pour démarrer : des questions en direct et un classement après chaque question.' },
          { title: 'CoPuzzle', challenge: 'copuzzle', text: 'Un puzzle à reconstituer à plusieurs, chacun avec son lot de pièces : il faut annoncer ses intentions et se coordonner.' },
          { title: 'Phrase Mystère', challenge: 'phraseMystere', text: 'Chaque joueur ne voit qu’une partie des mots : l’équipe doit mettre ses informations en commun pour reconstituer la phrase.' },
          { title: 'Pari sur moi', challenge: 'pariSurMoi', text: 'Chacun propose une affirmation sur lui-même et les autres votent vrai ou bluff : idéal pour une équipe qui se connaît encore peu.' },
        ],
      },
      {
        title: 'Le déroulé type',
        ordered: true,
        items: [
          { title: 'Choisir un seul défi adapté au créneau', text: 'Regardez la durée et les règles de chaque défi dans le catalogue, puis retenez celui qui tient dans votre créneau avec le temps de présentation et de débrief.' },
          { title: 'Préparer à l’avance', text: 'Créez la session dans le Session Builder avant le jour J et testez l’accès avec le lien et le code. Le jour même, il ne reste qu’à inviter les participants, présenter les règles et lancer le défi.' },
          { title: 'Débriefer en quelques minutes', text: 'Appuyez-vous sur la synthèse de fin de session : qu’est-ce qui a aidé le groupe à coopérer, qu’essaierait-on de faire autrement ? Notez une action concrète.' },
          { title: 'Fixer le prochain rendez-vous', text: 'Un défi par mois ou par trimestre, en variant les défis du catalogue pour que chaque session apporte quelque chose de nouveau.' },
        ],
      },
    ],
    faq: [
      { question: 'Un team building court remplace-t-il une journée d’équipe ?', answer: 'Non, il la complète. Une journée d’équipe crée un souvenir fort quelques fois par an ; un moment court entretient le lien entre deux rendez-vous.' },
      { question: 'Combien de temps faut-il prévoir au total ?', answer: 'Comptez les règles, le défi et un débrief : 30 à 60 minutes selon le défi, qui dure de 15 à 35 minutes.' },
      { question: 'Faut-il une préparation particulière des participants ?', answer: 'Non. Chacun rejoint depuis son navigateur avec le lien et le code. L’animateur présente les règles au début de la session.' },
    ],
  },
};

export default teamBuildingGuides;
