const selectors = {
  card: document.querySelector(".cv-card"),
  avatar: document.getElementById("avatar"),
  name: document.getElementById("minister-name"),
  title: document.getElementById("minister-title"),
  tagline: document.getElementById("minister-tagline"),
  summary: document.getElementById("minister-summary"),
  missions: document.getElementById("minister-missions"),
  highlights: document.getElementById("minister-highlights"),
  skills: document.getElementById("minister-skills"),
  training: document.getElementById("minister-training"),
  networks: document.getElementById("minister-networks"),
  email: document.getElementById("minister-email"),
  cabinet: document.getElementById("minister-cabinet"),
  generateBtn: document.getElementById("generate-btn"),
  nameInput: document.getElementById("name-input"),
  downloadBtn: document.getElementById("download-pdf"),
  biography: document.getElementById("minister-biography"),
  metricValues: [
    document.getElementById("metric-value-1"),
    document.getElementById("metric-value-2"),
    document.getElementById("metric-value-3"),
  ],
  metricLabels: [
    document.getElementById("metric-label-1"),
    document.getElementById("metric-label-2"),
    document.getElementById("metric-label-3"),
  ],
  roadmap: document.getElementById("minister-roadmap"),
  journey: document.getElementById("minister-journey"),
  quote: document.getElementById("minister-quote"),
  quoteAuthor: document.getElementById("minister-quote-author"),
  modal: document.getElementById("congratz-modal"),
  modalCard: document.getElementById("congratz-card"),
  modalClose: document.getElementById("modal-close"),
  modalAction: document.getElementById("modal-action"),
  modalName: document.getElementById("modal-name"),
  modalTitle: document.getElementById("modal-title"),
};

const BODY_STATES = {
  awaiting: "awaiting-name",
  revealed: "profile-ready",
};

function isAwaitingState() {
  return document.body?.classList.contains(BODY_STATES.awaiting) ?? false;
}

function revealProfileCard() {
  const body = document.body;
  if (!body) {
    return;
  }

  const wasAwaiting = body.classList.contains(BODY_STATES.awaiting);

  if (wasAwaiting) {
    body.classList.remove(BODY_STATES.awaiting);
  }

  body.classList.add(BODY_STATES.revealed);

  if (wasAwaiting && selectors.card) {
    requestAnimationFrame(() => {
      highlightCard();
    });
  }
}

const FIRST_NAMES = [
  "Alexandre",
  "Camille",
  "Éloïse",
  "Benjamin",
  "Chloé",
  "Malik",
  "Thaïs",
  "Lucie",
  "Arthur",
  "Louna",
  "Naël",
  "Bérénice",
  "Amaury",
  "Inès",
  "Raphaël",
  "Salomé",
  "Maëlle",
  "Gaspard",
  "Ibrahim",
  "Adèle",
  "Célestin",
  "Noémie",
];

const LAST_NAMES = [
  "Durand",
  "Lefèvre",
  "Moreau",
  "Lemoine",
  "Garnier",
  "Benchekroun",
  "Dubois",
  "Marchand",
  "Petit",
  "Diallo",
  "Fontaine",
  "Garcia",
  "Lambert",
  "Laurent",
  "Rousseau",
  "Fabre",
  "Nguyen",
  "Clément",
  "Raynaud",
  "Boulanger",
  "Perrault",
  "Carpentier",
];

const MINISTER_ROLES = [
  {
    id: "premier-ministre",
    title: "Premier ministre",
    tagline: "Chef d'orchestre de l'action gouvernementale",
    summary: "Dirige l'action du gouvernement, garantit la cohérence interministérielle et veille à l'exécution des décisions du Conseil des ministres.",
    biography: "Ancien haut fonctionnaire passé par Matignon et les assemblées, elle coordonne désormais l'ensemble des politiques publiques en plaçant la transition écologique, la justice sociale et la souveraineté comme boussoles prioritaires.",
    missions: [
      "Coordonner la feuille de route gouvernementale et fixer les priorités stratégiques",
      "Assurer la cohésion des ministres et l'efficacité interministérielle",
      "Engager la responsabilité du gouvernement devant l'Assemblée nationale",
    ],
    highlights: [
      "A lancé un contrat de transformation de l'action publique articulant écologie et compétitivité",
      "A piloté la cellule de crise interministérielle lors d'événements climatiques majeurs",
      "A instauré un tableau de bord en temps réel du suivi des réformes prioritaires",
    ],
    metrics: [
      { value: "94 %", label: "Décisions interministérielles exécutées" },
      { value: "18", label: "Comités de suivi animés / mois" },
      { value: "8 min", label: "Délai moyen d'arbitrage" },
    ],
    roadmap: [
      "Installer les conférences territoriales de planification écologique",
      "Finaliser le pacte de financement avec les collectivités locales",
      "Déployer un tableau de bord citoyen sur l'avancée des réformes",
    ],
    journey: [
      "2024 · Directrice de cabinet de la Première ministre",
      "2021 · Présidente de la commission des Finances de l'Assemblée nationale",
      "2017 · Conseillère Europe et climat à la Présidence de la République",
    ],
    quote: {
      text: "« Nous passons d'une logique de silo à une logique de coalition. »",
      author: "Interview Matignon, janvier 2025",
    },
    skills: ["Leadership gouvernemental", "Négociation parlementaire", "Gestion de crise", "Communication stratégique"],
    training: "ENA, Promotion Simone Veil · Institut d'études politiques de Paris",
    networks: "Présidence de la République · Conseil d'État · Conférence des présidents d'assemblée",
    cabinet: "Hôtel de Matignon, 57 rue de Varenne, Paris 7e",
  },
  {
    id: "economie-finances",
    title: "Ministre de l'Économie et des Finances",
    tagline: "Architecte de la stabilité macroéconomique",
    summary: "Pilote la stratégie budgétaire, fiscale et industrielle pour concilier compétitivité et justice sociale.",
    biography: "Spécialiste des finances publiques et des transitions industrielles, elle orchestre l'équilibre entre soutien à l'innovation, protection du pouvoir d'achat et crédibilité budgétaire auprès des partenaires européens.",
    missions: [
      "Définir la trajectoire budgétaire pluriannuelle de l'État",
      "Conduire les réformes fiscales en faveur de l'investissement productif",
      "Garantir le financement de la transition numérique des entreprises",
    ],
    highlights: [
      "A négocié un pacte industriel européen favorisant l'investissement dans les technologies bas-carbone",
      "A instauré un plan d'accompagnement des PME pour la transition numérique",
      "A sécurisé la note souveraine en réduisant le déficit structurel de 0,8 point",
    ],
    metrics: [
      { value: "+3,2 %", label: "Croissance des investissements productifs" },
      { value: "95 %", label: "Exécution du budget de relance" },
      { value: "-0,8 pt", label: "Réduction du déficit structurel" },
    ],
    roadmap: [
      "Finaliser la réforme de la fiscalité des entreprises à impact",
      "Accélérer la digitalisation des guichets publics économiques",
      "Sécuriser une nouvelle tranche de financement européen pour l'industrie verte",
    ],
    journey: [
      "2023 · Commissaire spécial au plan d'investissement France 2030",
      "2020 · Directrice générale du Trésor",
      "2016 · Conseillère économique à la Représentation permanente auprès de l'UE",
    ],
    quote: {
      text: "« Chaque euro doit préparer la prochaine décennie de souveraineté. »",
      author: "Conférence des finances publiques 2025",
    },
    skills: ["Macroéconomie", "Finances publiques", "Diplomatie économique", "Gouvernance des données"],
    training: "ENA, Promotion Léopold Sédar Senghor",
    networks: "Eurogroupe · Banque centrale européenne · Conseil de politique économique",
    cabinet: "139 rue de Bercy, Paris 12e",
  },
  {
    id: "transition-ecologique",
    title: "Ministre de la Transition écologique et de la Cohésion des territoires",
    tagline: "Chef d'orchestre de la neutralité carbone",
    summary: "Coordonne la planification écologique, la rénovation des territoires et la résilience face aux risques climatiques.",
    biography: "Urbaniste de formation, elle a construit son expertise au croisement de la planification territoriale, des grands opérateurs d'énergie et des collectivités ultramarines pour embarquer tous les territoires vers la neutralité carbone.",
    missions: [
      "Déployer des plans climat régionaux compatibles avec les objectifs 2050",
      "Accélérer la rénovation énergétique des bâtiments publics et privés",
      "Anticiper les risques climatiques majeurs en renforçant l'adaptation locale",
    ],
    highlights: [
      "A lancé un fonds d'investissement vert doté de 20 milliards d'euros sur cinq ans",
      "A orchestré la création d'agences locales de résilience climatique",
      "A déployé un baromètre national des mobilités sobres",
    ],
    metrics: [
      { value: "-32 %", label: "Émissions évitées sur les zones pilotes" },
      { value: "11 500", label: "Bâtiments rénovés / mois" },
      { value: "87 %", label: "Territoires dotés d'un plan d'adaptation" },
    ],
    roadmap: [
      "Boucler les contrats de transition écologique avec les métropoles",
      "Lancer la plateforme citoyenne de suivi des engagements climatiques",
      "Structurer un guichet unique pour la rénovation des copropriétés",
    ],
    journey: [
      "2022 · Présidente de l'Agence nationale de la cohésion des territoires",
      "2019 · Directrice des stratégies régionales à l'ADEME",
      "2015 · Préfète déléguée pour l'égalité des chances en Guadeloupe",
    ],
    quote: {
      text: "« La transition ne réussira que si chacun voit concrètement les bénéfices dans son quartier. »",
      author: "Assises des territoires 2025",
    },
    skills: ["Planification écologique", "Concertation territoriale", "Gestion des risques", "Innovation urbaine"],
    training: "Sciences Po Paris, Master Affaires publiques · Corps des Ponts",
    networks: "IPCC · Mission interministérielle pour la transition énergétique · Régions de France",
    cabinet: "244 boulevard Saint-Germain, Paris 7e",
  },
  {
    id: "armees",
    title: "Ministre des Armées",
    tagline: "Stratège de la souveraineté française",
    summary: "Assure la préparation opérationnelle des forces, la planification stratégique et le soutien aux industries de défense.",
    biography: "Officier supérieure passée par les opérations extérieures et la planification stratégique, elle pilote aujourd'hui la transformation des forces armées françaises à l'ère des conflits hybrides.",
    missions: [
      "Garantir la disponibilité opérationnelle des trois armées",
      "Piloter la loi de programmation militaire et ses investissements",
      "Coordonner les engagements extérieurs avec les partenaires alliés",
    ],
    highlights: [
      "A modernisé la composante cyberdéfense en créant un commandement dédié",
      "A renforcé les capacités de projection dans l'Indo-Pacifique",
      "A noué des coopérations industrielles pour la défense spatiale",
    ],
    metrics: [
      { value: "97 %", label: "Disponibilité opérationnelle des équipements" },
      { value: "€410 M", label: "Budget cyber nouvelle génération" },
      { value: "+22 %", label: "Capacités de projection renforcées" },
    ],
    roadmap: [
      "Finaliser la montée en puissance du commandement cyber",
      "Signer les accords industriels sur la composante spatiale",
      "Renforcer la réserve opérationnelle avec de nouveaux parcours d'engagement",
    ],
    journey: [
      "2023 · Chef d'état-major particulier du Président de la République",
      "2019 · Commandante des opérations spéciales au Levant",
      "2015 · Conseillère défense au sein de l'OTAN",
    ],
    quote: {
      text: "« Notre supériorité repose sur la combinaison des technologies et des femmes et hommes qui les servent. »",
      author: "Discours à l'École de guerre, 2024",
    },
    skills: ["Planification stratégique", "Relations internationales", "Gestion de crise", "Leadership opérationnel"],
    training: "École spéciale militaire de Saint-Cyr · Collège interarmées de défense",
    networks: "OTAN · Conseil de l'UE Affaires étrangères · Alliance spatiale européenne",
    cabinet: "14 rue Saint-Dominique, Paris 7e",
  },
  {
    id: "education-jeunesse",
    title: "Ministre de l'Éducation nationale et de la Jeunesse",
    tagline: "Ambassadrice de l'école inclusive",
    summary: "Conçoit les politiques éducatives, l'orientation et l'accompagnement des jeunes sur tout le territoire.",
    biography: "Ancienne professeure agrégée devenue rectrice, elle déploie une vision d'école inclusive, numérique et ouverte sur les territoires pour sécuriser les parcours des jeunes.",
    missions: [
      "Mettre en œuvre le socle commun de connaissances et de compétences",
      "Renforcer la formation continue des personnels éducatifs",
      "Développer les alliances éducatives entre écoles, familles et collectivités",
    ],
    highlights: [
      "A généralisé un programme de mentorat pour les élèves décrocheurs",
      "A lancé un plan numérique éducatif pour les zones rurales",
      "A revalorisé la carrière des enseignants débutants",
    ],
    metrics: [
      { value: "92 %", label: "Élèves maîtrisant le socle à la fin du cycle 3" },
      { value: "+28 %", label: "Formations continues suivies" },
      { value: "6 500", label: "Mentors mobilisés" },
    ],
    roadmap: [
      "Instaurer un pass d'orientation pour chaque collégien",
      "Achever l'équipement numérique des écoles rurales prioritaires",
      "Renforcer la coopération avec les associations d'éducation populaire",
    ],
    journey: [
      "2022 · Rectrice de l'académie de Lyon",
      "2019 · Directrice générale de la réussite éducative",
      "2014 · Enseignante référente en réseau d'éducation prioritaire",
    ],
    quote: {
      text: "« La République se construit chaque matin dans les salles de classe. »",
      author: "Congrès des chefs d'établissement 2025",
    },
    skills: ["Politiques publiques", "Ingénierie pédagogique", "Management de réseau", "Dialogue social"],
    training: "Agrégation de lettres modernes · Institut des hautes études de l'éducation et de la formation",
    networks: "UNESCO · Réseau des ministres européens de l'Éducation · Associations d'élus locaux",
    cabinet: "110 rue de Grenelle, Paris 7e",
  },
  {
    id: "interieur-outremer",
    title: "Ministre de l'Intérieur et des Outre-mer",
    tagline: "Garant de la cohésion républicaine",
    summary: "Coordonne la sécurité intérieure, la gestion des crises et les politiques de proximité dans l'Hexagone et les territoires ultramarins.",
    biography: "Préfète de carrière ayant exercé en outre-mer et dans les grandes métropoles, elle connaît finement les enjeux de sécurité, de prévention et de continuité des services publics.",
    missions: [
      "Assurer la continuité des services publics dans les territoires ultramarins",
      "Conduire la modernisation des forces de sécurité intérieure",
      "Piloter la prévention des risques majeurs et la sécurité civile",
    ],
    highlights: [
      "A instauré une cellule interministérielle de gestion des crises climatiques",
      "A déployé un programme de police de sécurité du quotidien",
      "A renforcé l'autonomie stratégique des collectivités ultramarines",
    ],
    metrics: [
      { value: "-18 %", label: "Délinquance de voie publique" },
      { value: "4 h", label: "Délai moyen de rétablissement des services critiques" },
      { value: "32", label: "Plans de résilience territoriale signés" },
    ],
    roadmap: [
      "Généraliser les brigades de contact dans les zones rurales",
      "Moderniser le système d'alerte population outre-mer",
      "Renforcer le continuum sécurité-justice avec de nouveaux outils numériques",
    ],
    journey: [
      "2021 · Haut-commissaire de la République en Polynésie française",
      "2018 · Préfète de la région Hauts-de-France",
      "2014 · Directrice de la sécurité publique de Paris",
    ],
    quote: {
      text: "« La cohésion républicaine se mesure à la capacité d'être présent partout, tout le temps. »",
      author: "Comité national de la sécurité 2025",
    },
    skills: ["Gestion de crise", "Pilotage territorial", "Sécurité intérieure", "Innovation publique"],
    training: "Institut national du service public · Préfecture hors classe",
    networks: "Conseil national de la sécurité · Préfets de région · Collectivités d'outre-mer",
    cabinet: "Place Beauvau, Paris 8e",
  },
  {
    id: "sante-prevention",
    title: "Ministre de la Santé et de la Prévention",
    tagline: "Chef d'orchestre de la protection sanitaire",
    summary: "Supervise le système de santé, coordonne les politiques de prévention et prépare les plans de réponse sanitaire.",
    biography: "Médecin de santé publique passée par la Haute Autorité de santé, elle structure une politique sanitaire axée sur la prévention, la souveraineté industrielle et la réduction des inégalités territoriales.",
    missions: [
      "Déployer une stratégie de prévention des maladies chroniques",
      "Réduire les inégalités territoriales d'accès aux soins",
      "Renforcer la souveraineté sanitaire par la relocalisation des productions critiques",
    ],
    highlights: [
      "A institué un réseau de centres territoriaux de santé intégrés",
      "A négocié un accord cadre sur la télémédecine avec les professionnels",
      "A mis en place un baromètre national de prévention",
    ],
    metrics: [
      { value: "+35 %", label: "Couverture vaccinale adulte" },
      { value: "-12 %", label: "Taux d'hospitalisations évitables" },
      { value: "18", label: "Sites de production relocalisés" },
    ],
    roadmap: [
      "Ouvrir 50 centres de prévention intégrés supplémentaires",
      "Lancer le carnet de santé numérique universel",
      "Pérenniser les stocks stratégiques de médicaments critiques",
    ],
    journey: [
      "2022 · Directrice générale de l'offre de soins",
      "2018 · Présidente de la Haute Autorité de santé",
      "2013 · Médecin épidémiologiste à Santé publique France",
    ],
    quote: {
      text: "« Prévenir, c'est éviter la double peine de la souffrance et du coût. »",
      author: "Rencontres nationales de la santé 2025",
    },
    skills: ["Gouvernance hospitalière", "Santé publique", "Analyse de données", "Concertation sociale"],
    training: "Doctorat en médecine · École des hautes études en santé publique",
    networks: "OMS · Haute Autorité de santé · Conférence des directeurs d'ARS",
    cabinet: "14 avenue Duquesne, Paris 7e",
  },
  {
    id: "culture",
    title: "Ministre de la Culture",
    tagline: "Passeur d'imaginaires",
    summary: "Protège le patrimoine, accompagne la création et veille à l'accès de tous à la vie culturelle.",
    biography: "Issue du monde du spectacle vivant et des politiques culturelles territoriales, elle défend une culture accessible, innovante et respectueuse des artistes.",
    missions: [
      "Soutenir les filières culturelles et leurs transitions numériques",
      "Valoriser le patrimoine matériel et immatériel sur tout le territoire",
      "Promouvoir l'éducation artistique et culturelle dès le plus jeune âge",
    ],
    highlights: [
      "A créé un fonds de transition numérique pour les scènes indépendantes",
      "A inscrit de nouveaux sites sur la liste du patrimoine mondial",
      "A lancé un pass culture intergénérationnel",
    ],
    metrics: [
      { value: "+24 %", label: "Publics éloignés touchés" },
      { value: "310", label: "Lieux labellisés éco-culture" },
      { value: "€1,8 Md", label: "Investis dans les industries culturelles" },
    ],
    roadmap: [
      "Étendre le pass culture aux seniors et aux agents publics",
      "Accompagner 200 structures dans la sobriété énergétique",
      "Créer un portail unique de droits voisins pour les artistes",
    ],
    journey: [
      "2021 · Directrice générale de la création artistique",
      "2018 · Fondatrice d'un incubateur d'entreprises culturelles",
      "2014 · Administratrice d'une scène nationale",
    ],
    quote: {
      text: "« La culture est l'infrastructure émotionnelle de la nation. »",
      author: "Discours d'ouverture d'Avignon 2024",
    },
    skills: ["Industries culturelles", "Diplomatie d'influence", "Management de projet", "Stratégie numérique"],
    training: "École du Louvre · Sciences Po, Master Culture",
    networks: "UNESCO · Centre national de la musique · Réseau des DRAC",
    cabinet: "182 rue Saint-Honoré, Paris 1er",
  },
  {
    id: "justice",
    title: "Garde des Sceaux, ministre de la Justice",
    tagline: "Gardienne de l'État de droit",
    summary: "Conçoit la politique pénale, modernise la justice et veille aux droits fondamentaux.",
    biography: "Magistrate de carrière passée par les juridictions spécialisées et les négociations européennes, elle modernise la justice pour la rendre plus rapide, plus accessible et plus protectrice.",
    missions: [
      "Mettre en œuvre la politique pénale et l'accès au droit",
      "Moderniser les infrastructures judiciaires et numériques",
      "Renforcer la justice de proximité et les alternatives aux peines",
    ],
    highlights: [
      "A refondu le code de procédure civile pour accélérer les décisions",
      "A créé des pôles spécialisés pour les crimes environnementaux",
      "A déployé une plateforme de médiation numérique sécurisée",
    ],
    metrics: [
      { value: "-35 %", label: "Délais moyens de jugement" },
      { value: "82 %", label: "Taux de médiation concluante" },
      { value: "120 000", label: "Usagers accompagnés dans les Maisons du droit" },
    ],
    roadmap: [
      "Achever la numérisation des procédures pénales",
      "Étendre les tribunaux des proximités à 50 nouvelles communes",
      "Déployer un plan de prévention de la récidive avec le secteur associatif",
    ],
    journey: [
      "2023 · Procureure générale près la cour d'appel de Paris",
      "2020 · Représentante permanente adjointe auprès de la Cour européenne des droits de l'homme",
      "2015 · Juge d'instruction spécialisée environnement",
    ],
    quote: {
      text: "« Une justice qui protège est une justice qui décide vite et écoute mieux. »",
      author: "États généraux de la Justice 2024",
    },
    skills: ["Droit public", "Négociation", "Conduite du changement", "Protection des libertés"],
    training: "École nationale de la magistrature · Master Droit public",
    networks: "Conseil supérieur de la magistrature · Barreaux de France · Commission européenne",
    cabinet: "13 place Vendôme, Paris 1er",
  },
  {
    id: "agriculture",
    title: "Ministre de l'Agriculture et de la Souveraineté alimentaire",
    tagline: "Artisan de la transition agroécologique",
    summary: "Sécurise les filières agricoles, encourage la souveraineté alimentaire et accompagne les agriculteurs.",
    biography: "Ingénieure agronome issue d'une exploitation familiale, elle fédère les filières pour conjuguer transition agroécologique, souveraineté alimentaire et rémunération juste des producteurs.",
    missions: [
      "Accélérer la conversion agroécologique des exploitations",
      "Garantir la résilience alimentaire face aux crises climatiques",
      "Développer les circuits courts et la souveraineté en protéines végétales",
    ],
    highlights: [
      "A lancé un plan protéines locales doté d'un milliard d'euros",
      "A triplement le fonds de calamités agricoles pour les aléas climatiques",
      "A créé des campus agricoles d'innovation",
    ],
    metrics: [
      { value: "48 %", label: "Exploitations engagées dans l'agroécologie" },
      { value: "+22 %", label: "Revenus moyens des agriculteurs accompagnés" },
      { value: "€1 Md", label: "Plan protéines locales" },
    ],
    roadmap: [
      "Boucler les contrats de filière territoriaux sur la relocalisation",
      "Lancer un label national de la restauration collective durable",
      "Sécuriser un fonds d'assurance climatique mutualisé",
    ],
    journey: [
      "2021 · Présidente de l'Agence nationale de sécurité sanitaire",
      "2017 · Directrice d'une coopérative agroalimentaire durable",
      "2012 · Conseillère agriculture auprès du Parlement européen",
    ],
    quote: {
      text: "« L'indépendance alimentaire se gagne hectare par hectare, contrat par contrat. »",
      author: "Salon international de l'agriculture 2025",
    },
    skills: ["Agroéconomie", "Transition écologique", "Gestion de filières", "Concertation européenne"],
    training: "Institut national agronomique · Corps des ingénieurs des ponts, eaux et forêts",
    networks: "PAC · FNSEA · Coopératives agricoles · INRAE",
    cabinet: "78 rue de Varenne, Paris 7e",
  },
  {
    id: "travail-plein-emploi",
    title: "Ministre du Travail, du Plein emploi et de l'Insertion",
    tagline: "Bâtisseuse des transitions professionnelles",
    summary: "Pilote les politiques d'emploi, les transitions professionnelles et la qualité du dialogue social.",
    biography: "Experte du dialogue social, elle conçoit des politiques d'emploi sur mesure pour sécuriser les reconversions et accélérer le plein emploi dans les territoires.",
    missions: [
      "Atteindre le plein emploi par des parcours personnalisés",
      "Accompagner les reconversions dans les secteurs en tension",
      "Sécuriser les négociations collectives sur le partage de la valeur",
    ],
    highlights: [
      "A généralisé le contrat de transition écologique pour les salariés",
      "A instauré un compte personnel de reconversion certifiant",
      "A simplifié les démarches pour les travailleurs indépendants",
    ],
    metrics: [
      { value: "4,3 %", label: "Taux de chômage national" },
      { value: "-38 %", label: "Chômage longue durée" },
      { value: "720 000", label: "Personnes accompagnées par an" },
    ],
    roadmap: [
      "Finaliser les pactes régionaux de compétences",
      "Renforcer la portabilité des droits sociaux en cas de mobilité",
      "Lancer un plan d'attractivité pour les métiers en tension",
    ],
    journey: [
      "2022 · Directrice générale de France Travail",
      "2019 · Médiatrice nationale du dialogue social",
      "2014 · Déléguée interministérielle à l'insertion des jeunes",
    ],
    quote: {
      text: "« Le plein emploi se construit personne par personne, entreprise par entreprise. »",
      author: "Conférence sociale 2025",
    },
    skills: ["Dialogue social", "Économie de l'emploi", "Gestion prévisionnelle", "Innovation sociale"],
    training: "Master Politiques sociales comparées · Institut national du travail",
    networks: "France Travail · Partenaires sociaux · Commission européenne",
    cabinet: "127 rue de Grenelle, Paris 7e",
  },
  {
    id: "affaires-etrangeres",
    title: "Ministre de l'Europe et des Affaires étrangères",
    tagline: "Voix de la diplomatie française",
    summary: "Coordonne l'action extérieure, la diplomatie économique et la réponse aux crises internationales.",
    biography: "Diplomate chevronnée passée par l'ONU et l'Union européenne, elle incarne une diplomatie d'influence, solidaire et attachée aux valeurs démocratiques.",
    missions: [
      "Défendre la position française dans les institutions multilatérales",
      "Synchroniser l'aide au développement avec les priorités climatiques",
      "Promouvoir l'attractivité de la France et ses talents à l'étranger",
    ],
    highlights: [
      "A initié une coalition internationale pour la gouvernance des océans",
      "A réformé le réseau consulaire pour simplifier les démarches à distance",
      "A promu la francophonie économique sur trois continents",
    ],
    metrics: [
      { value: "142", label: "Accords bilatéraux actualisés" },
      { value: "€6,5 Md", label: "Aide publique au développement verte" },
      { value: "+18 %", label: "Investissements étrangers entrants" },
    ],
    roadmap: [
      "Consolider la coalition pour la gouvernance des océans",
      "Déployer les Maisons France pour les talents à l'étranger",
      "Renforcer la coordination consulaire en situation de crise",
    ],
    journey: [
      "2021 · Représentante permanente adjointe auprès de l'ONU",
      "2017 · Ambassadrice en Afrique du Sud",
      "2013 · Conseillère diplomatique du Président du Parlement européen",
    ],
    quote: {
      text: "« Notre voix porte parce qu'elle conjugue exigence et partenariats. »",
      author: "Conférence des ambassadeurs 2025",
    },
    skills: ["Géopolitique", "Négociation multilatérale", "Sécurité internationale", "Influence économique"],
    training: "ENA, Section diplomatique · Collège d'Europe",
    networks: "ONU · Conseil de l'UE · Organisation internationale de la Francophonie",
    cabinet: "37 quai d'Orsay, Paris 7e",
  },
  {
    id: "enseignement-superieur",
    title: "Ministre de l'Enseignement supérieur et de la Recherche",
    tagline: "Accélératrice de la science ouverte",
    summary: "Dirige la stratégie universitaire, la recherche publique et le transfert technologique vers l'économie.",
    biography: "Chercheuse reconnue en physique quantique, elle relie laboratoires, universités et industrie pour faire de la France un leader de la science ouverte et de l'innovation.",
    missions: [
      "Renforcer l'autonomie des universités et leur rayonnement international",
      "Développer la science ouverte et la valorisation des données",
      "Soutenir les filières d'excellence et l'innovation de rupture",
    ],
    highlights: [
      "A créé des pôles universitaires d'innovation sur l'intelligence artificielle",
      "A quadruplé les financements doctoraux sur les thématiques climatiques",
      "A lancé un campus européen virtuel partagé",
    ],
    metrics: [
      { value: "+48 %", label: "Publications en open access" },
      { value: "6 200", label: "Thèses financées par an" },
      { value: "€3,4 Md", label: "Investis dans les pôles d'innovation" },
    ],
    roadmap: [
      "Finaliser la stratégie nationale de données de recherche",
      "Déployer les campus européens virtuels dans 8 nouvelles filières",
      "Renforcer les partenariats deeptech avec les PME industrielles",
    ],
    journey: [
      "2022 · Présidente du CNRS",
      "2019 · Vice-rectrice aux relations internationales, Sorbonne Université",
      "2014 · Responsable d'un laboratoire de recherche quantique CNRS",
    ],
    quote: {
      text: "« La connaissance partagée est un multiplicateur d'excellence. »",
      author: "Forum de la science ouverte 2025",
    },
    skills: ["Pilotage académique", "Innovation scientifique", "Partenariats publics-privés", "Management de la recherche"],
    training: "Doctorat en physique · École normale supérieure",
    networks: "CNRS · Horizon Europe · Conférence des présidents d'université",
    cabinet: "1 rue Descartes, Paris 5e",
  },
  {
    id: "sports-jo",
    title: "Ministre des Sports et des Jeux Olympiques et Paralympiques",
    tagline: "Maîtresse d'œuvre des grandes compétitions",
    summary: "Développe la pratique sportive, coordonne les grands événements et promeut l'héritage olympique.",
    biography: "Ancienne athlète de haut niveau devenue dirigeante sportive, elle veille à l'héritage olympique, à l'inclusion et à la transition durable des infrastructures.",
    missions: [
      "Garantir l'héritage durable des Jeux Olympiques et Paralympiques",
      "Soutenir la professionnalisation des structures sportives",
      "Promouvoir le sport santé et l'inclusion par l'activité physique",
    ],
    highlights: [
      "A orchestré la livraison des infrastructures olympiques en temps record",
      "A lancé un plan national pour le sport féminin de haut niveau",
      "A développé un label pour les équipements sportifs bas-carbone",
    ],
    metrics: [
      { value: "+1,6 M", label: "Pratiquants supplémentaires" },
      { value: "82 %", label: "Équipements hérités certifiés bas-carbone" },
      { value: "65", label: "Nouveaux centres de performance inclusifs" },
    ],
    roadmap: [
      "Déployer l'agenda héritage dans toutes les fédérations",
      "Accompagner la reconversion professionnelle des athlètes",
      "Lancer un plan sport-santé en entreprise",
    ],
    journey: [
      "2023 · Présidente du Comité d'organisation des Jeux Paralympiques",
      "2019 · Directrice de la haute performance à l'Agence nationale du sport",
      "2014 · Championne du monde relais 4x400 m",
    ],
    quote: {
      text: "« L'héritage, c'est transformer une émotion collective en politiques durables. »",
      author: "Cérémonie d'ouverture des Jeux 2024",
    },
    skills: ["Gestion d'événements", "Marketing territorial", "Pilotage budgétaire", "Diplomatie sportive"],
    training: "Master Management du sport · INSEP",
    networks: "Comité international olympique · Agence nationale du sport · Fédérations internationales",
    cabinet: "95 avenue de France, Paris 13e",
  },
  {
    id: "sante-numerique",
    title: "Ministre délégué chargé du Numérique et de l'Innovation",
    tagline: "Catalyseur de la souveraineté technologique",
    summary: "Impulse la stratégie numérique de l'État, la cybersécurité et l'accompagnement des écosystèmes innovants.",
    biography: "Entrepreneur passé par la recherche et les scale-ups, il met la souveraineté numérique, la cybersécurité et l'innovation responsable au cœur de l'action publique.",
    missions: [
      "Soutenir l'émergence de licornes à impact et de technologies souveraines",
      "Déployer l'identité numérique sécurisée pour tous les citoyens",
      "Piloter la transformation numérique des services publics",
    ],
    highlights: [
      "A créé un campus cyber européen fédérant plus de 400 acteurs",
      "A instauré un crédit d'impôt innovation à impact",
      "A cofondé une alliance franco-allemande pour les clouds de confiance",
    ],
    metrics: [
      { value: "+45 %", label: "Start-up deeptech financées" },
      { value: "9,2 /10", label: "Satisfaction des services publics numériques" },
      { value: "0", label: "Incidents critiques d'identité numérique" },
    ],
    roadmap: [
      "Déployer l'identité numérique dans 100 % des démarches administratives",
      "Structurer un fonds franco-européen pour les technologies souveraines",
      "Former 200 000 agents publics aux usages de l'IA responsable",
    ],
    journey: [
      "2022 · Directeur général de la mission French Tech",
      "2018 · Fondateur d'une scale-up de cybersécurité",
      "2013 · Chercheur associé en intelligence artificielle appliquée",
    ],
    quote: {
      text: "« Notre héritage numérique doit être robuste, frugal et éthique. »",
      author: "Sommet Tech for Good 2025",
    },
    skills: ["Stratégie numérique", "Cybersécurité", "Capital innovation", "Conduite du changement"],
    training: "Polytechnique · Stanford Graduate School of Business",
    networks: "French Tech · Gaia-X · Conseil national du numérique",
    cabinet: "20 avenue de Ségur, Paris 7e",
  },
];

let modalHideTimer = null;
let lastFocusedElement = null;

function randomElement(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
}

function initials(fullName) {
  const parts = fullName
    .split(/[-\s]+/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return "??";
  }

  if (parts.length === 1) {
    const word = parts[0];
    const first = word[0] ?? "?";
    const second = word[1] ?? word[0] ?? "?";
    return `${first}${second}`.toUpperCase();
  }

  const [first, second] = parts;
  return `${first[0] ?? ""}${second[0] ?? ""}`.toUpperCase();
}

function fillList(element, items) {
  if (!element) {
    return;
  }
  element.replaceChildren();
  const fragment = document.createDocumentFragment();
  const source = Array.isArray(items) ? items : [];
  source.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    fragment.appendChild(li);
  });
  element.appendChild(fragment);
}

function fillMetrics(metrics) {
  const data = Array.isArray(metrics) ? metrics : [];
  selectors.metricValues.forEach((node, index) => {
    if (!node) {
      return;
    }
    const metric = data[index];
    node.textContent = metric ? metric.value : "—";
  });

  selectors.metricLabels.forEach((node, index) => {
    if (!node) {
      return;
    }
    const metric = data[index];
    node.textContent = metric ? metric.label : "";
  });
}

function highlightCard() {
  selectors.card.classList.remove("flash");
  // Force reflow to restart the animation.
  void selectors.card.offsetWidth;
  selectors.card.classList.add("flash");
}

function resolveNames(inputValue) {
  if (!inputValue) {
    const firstName = randomElement(FIRST_NAMES);
    const lastName = randomElement(LAST_NAMES);
    return {
      fullName: `${firstName} ${lastName}`,
      firstName,
      lastName,
    };
  }

  const parts = inputValue.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] ?? "Ministre";
  const lastName = parts.length > 1 ? parts[parts.length - 1] : parts[0] ?? "France";
  return {
    fullName: parts.join(" "),
    firstName,
    lastName,
  };
}

function safeSlug(value, fallback) {
  const slug = slugify(value);
  return slug || fallback;
}

function generateProfile(forcedRole) {
  const role = forcedRole ?? randomElement(MINISTER_ROLES);
  const inputName = selectors.nameInput ? selectors.nameInput.value.trim() : "";
  const { fullName, firstName, lastName } = resolveNames(inputName);
  const emailUser = `${safeSlug(firstName, "ministre")}.${safeSlug(lastName, "republique")}`;
  const emailValue = `${emailUser}@gouvernement.fr`;

  selectors.avatar.textContent = initials(fullName);
  selectors.name.textContent = fullName;
  selectors.title.textContent = role.title;
  selectors.tagline.textContent = role.tagline;
  selectors.summary.textContent = role.summary;
  if (selectors.biography) {
    selectors.biography.textContent = role.biography;
  }
  fillList(selectors.missions, role.missions);
  fillList(selectors.highlights, role.highlights);
  fillList(selectors.skills, role.skills);
  fillMetrics(role.metrics);
  fillList(selectors.roadmap, role.roadmap);
  fillList(selectors.journey, role.journey);
  if (selectors.quote) {
    selectors.quote.textContent = role.quote?.text ?? "";
  }
  if (selectors.quoteAuthor) {
    selectors.quoteAuthor.textContent = role.quote?.author ?? "";
  }
  selectors.training.textContent = role.training;
  selectors.networks.textContent = `Réseaux : ${role.networks}`;
  selectors.email.textContent = emailValue;
  selectors.email.href = `mailto:${emailValue}`;
  selectors.cabinet.textContent = role.cabinet;

  highlightCard();

  return { role, fullName };
}

function isModalVisible() {
  return selectors.modal && !selectors.modal.hasAttribute("hidden");
}

function openCongratsModal(fullName, roleTitle) {
  if (!selectors.modal) {
    return;
  }

  if (modalHideTimer) {
    clearTimeout(modalHideTimer);
    modalHideTimer = null;
  }

  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  if (selectors.modalName) {
    selectors.modalName.textContent = fullName;
  }

  if (selectors.modalTitle) {
    selectors.modalTitle.textContent = roleTitle;
  }

  selectors.modal.removeAttribute("hidden");
  requestAnimationFrame(() => {
    selectors.modal?.classList.add("is-visible");
    if (selectors.modalCard) {
      selectors.modalCard.classList.remove("modal-animate");
      void selectors.modalCard.offsetWidth;
      selectors.modalCard.classList.add("modal-animate");
    }

    const focusTarget = selectors.modalAction || selectors.modalClose || selectors.modalCard;
    focusTarget?.focus({ preventScroll: true });
  });
}

function closeCongratsModal() {
  if (!selectors.modal || selectors.modal.hasAttribute("hidden")) {
    return;
  }

  revealProfileCard();

  selectors.modal.classList.remove("is-visible");
  modalHideTimer = window.setTimeout(() => {
    selectors.modal?.setAttribute("hidden", "");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      try {
        lastFocusedElement.focus({ preventScroll: true });
      } catch (error) {
        console.warn("Impossible de restituer le focus", error);
      }
    }
    lastFocusedElement = null;
    modalHideTimer = null;
  }, 240);
}

if (selectors.generateBtn) {
  selectors.generateBtn.addEventListener("click", () => {
    const { role, fullName } = generateProfile();
    openCongratsModal(fullName, role.title);
  });
}

async function downloadCvAsPdf() {
  if (!selectors.card || !selectors.downloadBtn) {
    return;
  }

  if (!window.jspdf || typeof html2canvas !== "function") {
    console.warn("Bibliothèques PDF non disponibles");
    return;
  }

  const originalLabel = selectors.downloadBtn.textContent;
  selectors.downloadBtn.disabled = true;
  selectors.downloadBtn.textContent = "Préparation du PDF…";
  const bodyElement = document.body instanceof HTMLElement ? document.body : null;
  bodyElement?.classList.add("exporting");

  try {
    const canvas = await html2canvas(selectors.card, {
      scale: window.devicePixelRatio > 1 ? 2 : 1.5,
      backgroundColor: null,
      useCORS: true,
      logging: false,
    });

    const imageData = canvas.toDataURL("image/png");
    const pdf = new window.jspdf.jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
    const imgWidth = canvas.width * ratio;
    const imgHeight = canvas.height * ratio;
    const xOffset = (pageWidth - imgWidth) / 2;
    const yOffset = Math.max((pageHeight - imgHeight) / 2, 20);

    pdf.addImage(imageData, "PNG", xOffset, yOffset, imgWidth, imgHeight, undefined, "FAST");
    const latestRole = selectors.title.textContent || "ministre";
    const profileName = selectors.name.textContent || "profil";
    const fileSlug = safeSlug(`${profileName}-${latestRole}`, "cv-ministeriel");
    pdf.save(`cv-${fileSlug}.pdf`);
  } catch (error) {
    console.error("Impossible de générer le PDF", error);
    alert("Une erreur est survenue lors de la génération du PDF. Veuillez réessayer.");
  } finally {
    bodyElement?.classList.remove("exporting");
    selectors.downloadBtn.disabled = false;
    selectors.downloadBtn.textContent = originalLabel;
  }
}

if (selectors.downloadBtn) {
  selectors.downloadBtn.addEventListener("click", downloadCvAsPdf);
}

if (selectors.nameInput) {
  selectors.nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const { role, fullName } = generateProfile();
      openCongratsModal(fullName, role.title);
    }
  });
}

if (selectors.modalClose) {
  selectors.modalClose.addEventListener("click", closeCongratsModal);
}

if (selectors.modalAction) {
  selectors.modalAction.addEventListener("click", (event) => {
    event.preventDefault();

    const downloadTarget = selectors.downloadBtn instanceof HTMLElement ? selectors.downloadBtn : null;
    const cardElement = selectors.card instanceof HTMLElement ? selectors.card : null;

    if (downloadTarget) {
      lastFocusedElement = downloadTarget;
    }

    closeCongratsModal();

    if (cardElement) {
      window.setTimeout(() => {
        cardElement.scrollIntoView({ behavior: "smooth", block: "start" });
        if (downloadTarget) {
          try {
            downloadTarget.focus({ preventScroll: true });
          } catch (error) {
            // Ignore focus errors silently.
          }
        }
      }, 280);
    }
  });
}

if (selectors.modal) {
  selectors.modal.addEventListener("click", (event) => {
    if (event.target === selectors.modal) {
      closeCongratsModal();
    }
  });
}

if (isAwaitingState() && selectors.nameInput) {
  try {
    selectors.nameInput.focus({ preventScroll: true });
  } catch (error) {
    // Certains navigateurs empêchent la focalisation automatique ; on ignore simplement l'erreur.
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isModalVisible()) {
    closeCongratsModal();
  }
});
