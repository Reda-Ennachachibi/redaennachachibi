/* ============================================================
   CONTENU PERSONNEL DU SITE : le seul fichier à modifier au quotidien.

   - Écris tes textes entre les guillemets "comme ceci".
   - Laisse "" si tu n'as pas encore l'information.
   - Si ton texte contient des guillemets, utilise « » à la place.
   - Pour ajouter un projet, un stage... copie un bloc { ... },
     colle-le juste après et garde la virgule entre les deux.
   - Mets tes PDF dans le dossier « documents » et écris le nom
     exact du fichier ici, par exemple "cv-fr.pdf".

   brouillon: true   -> le site montre en pointillés ce qui manque
   brouillon: false  -> tout ce qui est vide disparaît (version jury)
   ============================================================ */
window.PORTFOLIO = {

  brouillon: false,

  identite: {
    prenom: "Reda",
    nom: "Ennachachibi",
    photo: "photo.jpg",   // à côté de index.html
    email: "reda.ennachachibi@etu.toulouse-inp.fr",
    linkedin: "https://www.linkedin.com/in/reda-ennachachibi-673ab7378/",
    video: ""             // elevator pitch de 2-3 min en anglais, https://...
  },

  // 3 ou 4 phrases : d'où tu viens, ton parcours avant l'N7, pourquoi l'ingénierie.
  presentation: "J'ai fait mes études à Casablanca : un baccalauréat général au lycée français Léon l'Africain, puis une classe préparatoire MPSI-MP au lycée Mohammed V.\n\nDepuis 2025, je me forme à l'électronique, à l'énergie électrique et à l'automatique à l'ENSEEIHT. À côté des cours, je travaille sur la batterie haute tension de la monoplace électrique du N7 Racing Team et je joue dans l'équipe de football de l'école.",

  parcours: [
    { titre: "ENSEEIHT, Toulouse INP", dates: "2025-2028", texte: "Diplôme d'ingénieur en Électronique, Énergie Électrique et Automatique (3EA)." },
    { titre: "Lycée Mohammed V, Casablanca", dates: "2023-2025", texte: "Classe préparatoire aux grandes écoles, MPSI puis MP." },
    { titre: "Lycée français Léon l'Africain, Casablanca", dates: "2021-2023", texte: "Baccalauréat général, spécialités mathématiques et physique, mention très bien." }
  ],

  // Origine de la motivation.
  declic: "Ce sont les cours sur les réseaux électriques qui m'ont le plus donné envie d'apprendre depuis mon entrée à l'école. C'est la matière qui m'intéresse le plus, et c'est elle qui guide mon choix de parcours.",

  // Un exemple précis : quel cours ou TP, quelle notion, ce qui a surpris ou plu.
  declicExemple: "",

  // Autres motivations proposées. Relis, corrige avec tes mots, puis mets
  // confirme: true pour celles qui sont vraies. Les autres n'apparaîtront pas au jury.
  motivations: [
    { titre: "Un métier utile à tous", confirme: true,
      texte: "Hôpitaux, usines, logements : tout dépend d'un réseau qui fonctionne à chaque instant. J'aime l'idée de travailler sur un service que l'on remarque seulement quand il s'arrête." },
    { titre: "Un défi technique complet", confirme: true,
      texte: "Un réseau réunit l'électronique de puissance, la commande et le numérique. Je préfère comprendre un système entier plutôt que me limiter à un seul composant." },
    { titre: "Un secteur sans frontières", confirme: true,
      texte: "Les réseaux européens sont interconnectés et leurs grands projets réunissent plusieurs pays. C'est le cadre international dans lequel je veux débuter." },
    { titre: "Construire au Maroc", confirme: true,
      texte: "Le Maroc renforce son réseau électrique et prépare une grande liaison HVDC entre le Sud et le Centre. Je veux y revenir avec un savoir-faire et créer de l'activité." }
  ],

  // Projet d'entreprise au Maroc. Domaine proposé : relis, corrige, puis mets confirme: true.
  entreprise: {
    confirme: true,
    idee: "Créer une entreprise d'ingénierie spécialisée dans les réseaux électriques des sites industriels : études, réglage des protections, mise en service, puis suivi des installations.",
    etapes: [
      "Pendant mes études : découvrir l'entrepreneuriat avec les dispositifs de l'école, comme Nstart ou le statut étudiant-entrepreneur.",
      "Revenus visés : des études et des mises en service au départ, puis des contrats annuels de suivi et de maintenance, plus réguliers.",
      "En Europe : apprendre à mener une étude de réseau de bout en bout, puis à gérer un budget, une équipe et des clients.",
      "Avant le retour : interroger une dizaine d'industriels marocains sur leurs besoins, puis tester mes services sur une première mission.",
      "Si le projet n'est pas mûr en 2034 : prendre d'abord un poste de direction de projets au Maroc."
    ]
  },

  // Cours utiles au projet professionnel.
  coursPreferes: [
    { titre: "Réseaux électriques", texte: "La matière qui m'a le plus donné envie d'apprendre, et le cœur du métier que je vise." },
    { titre: "Électronique de puissance", texte: "La base des convertisseurs utilisés dans les liaisons HVDC et dans la conduite des réseaux modernes. SEF la prolonge avec les cellules de commutation." },
    { titre: "Systèmes asservis", texte: "La base pour réguler une tension, un courant ou une puissance, avant la commande numérique du S8." }
  ],

  projets: [
    { titre: "Batterie de la monoplace électrique, N7 Racing Team",
      contexte: "L'équipe conçoit la monoplace électrique de l'école pour la compétition internationale Formula Student.",
      role: "Membre du pôle Électronique, sur le système de gestion de la batterie (BMS).",
      methode: "Surveillance des tensions et des températures des cellules, équilibrage, sécurité haute tension, dans le respect d'un règlement technique strict.",
      resultat: "",
      lecon: "L'architecture d'un BMS, la sécurité d'une batterie lithium-ion haute tension et le travail en équipe pluridisciplinaire.",
      pont: "Mesurer, protéger, équilibrer : ce sont aussi des fonctions essentielles d'un réseau électrique, où le stockage prend une place croissante.",
      fichier: "", lien: "" }
  ],

  competences: {
    techniques: [
      "Simulation : Matlab, Simulink, PSpice",
      "Programmation : C, Python, assembleur",
      "Conception numérique : Quartus",
      "Batteries : architecture d'un BMS, équilibrage, sécurité haute tension"
    ],
    humaines: [
      "Travail en équipe : projet pluridisciplinaire du N7 Racing Team",
      "Relation client : stage au service technico-commercial de CFIMU",
      "Adaptabilité : trois services découverts en six semaines de stage",
      "Rigueur : application du règlement technique de Formula Student"
    ],
    langues: ["Français et arabe : langues maternelles", "Anglais : B2", "Allemand : débutant"]
  },

  // Facultatif. Laisse vide si tu n'as pas passé les tests : la partie n'apparaît pas.
  tests: {
    mbti: "",
    belbin: ""
  },

  // Entretiens réalisés sur My Job Glasses. « appris » et « impact » sont à écrire
  // toi-même, avec ce qui a réellement été dit. Prénoms seuls, car le site est public.
  mentors: [
    { nom: "Jean-Charles", poste: "chef de projet et formateur en gestion de projets complexes", entreprise: "Safran", date: "29 octobre 2025",
      interet: "Son métier est la gestion de projets complexes, l'étape que je vise après mes premières années d'études techniques.",
      appris: "", impact: "", fichier: "" },
    { nom: "Enzo", poste: "ingénieur validation informatique et électronique", entreprise: "Airbus Defence and Space", date: "6 novembre 2025",
      interet: "La validation d'équipements est une compétence utile aussi dans les réseaux, où chaque installation est testée avant sa mise en service.",
      appris: "", impact: "", fichier: "" },
    { nom: "Ranto", poste: "Key Account Manager", entreprise: "NOF Metal Coatings", date: "",
      interet: "Son parcours réunit un diplôme d'ingénieur, une école de commerce et des expériences dans plusieurs pays européens : une double compétence utile pour créer une entreprise.",
      appris: "", impact: "", fichier: "" }
  ],

  // Visite d'entreprise. « vu » et « echange » sont à écrire toi-même, avec tes vrais souvenirs.
  // « bilan » est un texte proposé : relis, corrige, puis mets confirme: true.
  visite: {
    entreprise: "Enedis",
    date: "9 décembre 2026",
    lieu: "",
    resume: "Pendant la journée de visite d'entreprise, j'ai découvert Enedis et j'ai pu échanger avec la personne qui nous guidait.",
    vu: "Un poste source, l'ouvrage central du réseau de distribution. Il fait passer l'électricité du réseau HTB au réseau HTA. Au programme : la protection des biens et des personnes, les régimes de neutre, les télécommunications (radio, fibre, satellite) et la gestion des risques, de la HTB à la très basse tension.",
    echange: "Nous avons parlé du métier d'ingénieur en réseaux électriques et du parcours de l'énergie, jusqu'au consommateur. Cet échange m'a intéressé, car c'est le métier que je vise.",
    confirme: true,
    bilan: [
      "Le poste source montre qu'un réseau n'est pas seulement fait de lignes. C'est un système complet, où l'énergie, les protections et les télécommunications doivent fonctionner ensemble. C'est cette vision d'ensemble que je cherche avec SEF.",
      "C'est aussi un point sensible : un défaut dans un poste peut couper l'alimentation de nombreux clients. Il faut donc le détecter, l'isoler et rétablir le courant vite. Ce travail sur la protection et la conduite du réseau est ce qui m'attire dans ce métier.",
      "Enfin, cela éclaire mon projet d'entreprise. Raccorder un site industriel demande de comprendre ces ouvrages, leurs protections et leurs risques."
    ]
  },

  stages: [
    { titre: "Stage d'observation de 6 semaines", entreprise: "Comptoir des Fournitures Industrielles du Maghreb (CFIMU), Casablanca", dates: "Juin et juillet 2026",
      mission: "Découverte de trois services : technico-commercial (conseil et relation client), réparations (diagnostic et remise en état de matériel industriel) et logistique (stocks et expéditions).",
      resultat: "",
      lecon: "Communiquer avec des clients, m'adapter à des métiers différents, m'organiser et respecter des délais.",
      pont: "J'ai vu comment une entreprise industrielle marocaine s'organise autour de ses clients. C'est une première expérience utile pour créer un jour la mienne.",
      fichier: "" }
  ],

  // Mobilité : statut "faite", "confirmée" ou "prévue". Les semaines s'additionnent toutes seules.
  mobilite: [
    { quoi: "Semestre 9 à NTNU", lieu: "Trondheim, Norvège", dates: "Automne 2027", semaines: 0, statut: "Demandée, en attente de réponse",
      apport: "Étudier les réseaux électriques en anglais, dans un pays relié à ses voisins par des liaisons HVDC sous-marines.", fichier: "" },
    { quoi: "Études d'ingénieur à l'ENSEEIHT", lieu: "Toulouse, France", dates: "Depuis 2025", semaines: 0, statut: "En cours",
      apport: "Quitter Casablanca pour Toulouse : m'adapter à un nouveau pays et à une nouvelle façon d'étudier.", fichier: "" }
  ],

  // Engagement citoyen : 40 h demandées sur les 3 ans. Les heures s'additionnent toutes seules.
  engagements: [
    { titre: "Clean walks", structure: "", dates: "", heures: 0,
      action: "Je participe à des clean walks, des marches pendant lesquelles on ramasse les déchets.", competences: "", odd: "ODD 15, vie terrestre", fichier: "" },
    { titre: "Journée WomeN7", structure: "avec le N7 Racing Team", dates: "", heures: 0,
      action: "J'ai participé avec l'équipe à cette journée du programme étudiant qui sensibilise à l'égalité entre les femmes et les hommes dans l'ingénierie.", competences: "", odd: "ODD 5, égalité entre les sexes", fichier: "" }
  ],

  activites: [
    { titre: "Football", texte: "Membre de l'équipe de football de l'Association sportive de l'ENSEEIHT." },
    { titre: "N7 Racing Team", texte: "Membre du pôle Électronique de l'équipe qui conçoit la monoplace électrique de l'école." }
  ],

  documents: {
    cvFr: "cv-fr.pdf",             // "cv-fr.pdf"
    cvEn: "cv-en.pdf",             // "cv-en.pdf"
    lettre: "lettre-fr.pdf",
    lettreEn: "lettre-en.pdf",
    offre: "https://careers.sse.com/jobs/hvdc-centre-engineering-summer-placement-glasgow-renfrewshire-renfrewshire-united-kingdom",   // remplace par "offre.pdf" dès que tu as le PDF de l'annonce
    diapos: "ppp-diapos.pdf",
    rapportStage: "",     // "rapport-stage-s6.pdf"
    certificatMjg: ""     // "certificat-my-job-glasses.pdf"
  },

  // Personnes réelles qui t'ont aidé.
  remerciements: ""
};
