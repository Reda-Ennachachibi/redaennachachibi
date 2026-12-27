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
    video: "#video"       // la vidéo est dans video.mp4, affichée dans l'onglet Projet pro
  },

  // 3 ou 4 phrases : d'où tu viens, ton parcours avant l'N7, pourquoi l'ingénierie.
  presentation: "I studied in Casablanca: first a French general baccalaureate at the Lycée Léon l'Africain, then two years of preparatory classes in mathematics and physics (MPSI-MP) at the Lycée Mohammed V.\n\nSince 2025, I have been studying electronics, electrical energy and automatic control at ENSEEIHT. Outside class, I work on the high-voltage battery of the N7 Racing Team's electric race car, and I play in the school football team.",

  parcours: [
    { titre: "ENSEEIHT, Toulouse INP", dates: "2025-2028", texte: "Engineering degree in Electronics, Electrical Energy and Automatic Control (3EA)." },
    { titre: "Lycée Mohammed V, Casablanca", dates: "2023-2025", texte: "Two-year preparatory classes for French engineering schools, in mathematics and physics (MPSI, then MP)." },
    { titre: "Lycée français Léon l'Africain, Casablanca", dates: "2021-2023", texte: "French general baccalaureate, majors in mathematics and physics, highest honours (mention très bien)." }
  ],

  // Origine de la motivation.
  declic: "Since I joined the school, the power grid courses have been the ones that made me want to learn the most. It is the subject that interests me most, and it guides my choice of track.",

  // Un exemple précis : quel cours ou TP, quelle notion, ce qui a surpris ou plu.
  declicExemple: "",

  // Autres motivations proposées. Relis, corrige avec tes mots, puis mets
  // confirme: true pour celles qui sont vraies. Les autres n'apparaîtront pas au jury.
  motivations: [
    { titre: "A job that is useful to everyone", confirme: true,
      texte: "Hospitals, factories, homes: everything depends on a grid that works at every moment. I like the idea of working on a service that people only notice when it stops." },
    { titre: "A complete technical challenge", confirme: true,
      texte: "A grid brings together power electronics, control and digital technology. I prefer to understand a whole system rather than focus on a single component." },
    { titre: "A sector without borders", confirme: true,
      texte: "European grids are interconnected, and their major projects bring several countries together. This is the international environment in which I want to start my career." },
    { titre: "Building in Morocco", confirme: true,
      texte: "Morocco is reinforcing its power grid and preparing a major HVDC link between the South and the Centre. I want to return with real expertise and create business there." }
  ],

  // Projet d'entreprise au Maroc. Domaine proposé : relis, corrige, puis mets confirme: true.
  entreprise: {
    confirme: true,
    idee: "To start an engineering company specialised in the electrical networks of industrial sites: studies, protection settings, commissioning, then monitoring of the installations.",
    etapes: [
      "During my studies: discover entrepreneurship through the school's programmes, such as Nstart or the French student-entrepreneur status.",
      "Expected income: studies and commissioning at first, then yearly monitoring and maintenance contracts, which are more regular.",
      "In Europe: learn to carry out a grid study from start to finish, then to manage a budget, a team and clients.",
      "Before returning: ask about ten Moroccan industrial companies about their needs, then test my services on a first assignment.",
      "If the project is not ready in 2034: first take a project management position in Morocco."
    ]
  },

  // Cours utiles au projet professionnel.
  coursPreferes: [
    { titre: "Power grids", texte: "The subject that made me want to learn the most, and the core of the job I am aiming for." },
    { titre: "Power electronics", texte: "The basis of the converters used in HVDC links and in the operation of modern grids. SEF takes it further with switching cells." },
    { titre: "Feedback control systems", texte: "The basis for regulating a voltage, a current or a power, before digital control in S8." }
  ],

  projets: [
    { titre: "Battery of the electric race car, N7 Racing Team",
      contexte: "The team designs the school's electric race car for the international Formula Student competition.",
      role: "Member of the Electronics team, working on the battery management system (BMS).",
      methode: "Monitoring of cell voltages and temperatures, balancing and high-voltage safety, in compliance with strict technical rules.",
      resultat: "",
      lecon: "The architecture of a BMS, the safety of a high-voltage lithium-ion battery, and teamwork across several disciplines.",
      pont: "Measuring, protecting, balancing: these are also essential functions of a power grid, where storage plays a growing role.",
      fichier: "", lien: "" }
  ],

  competences: {
    techniques: [
      "Simulation: Matlab, Simulink, PSpice",
      "Programming: C, Python, assembly language",
      "Digital design: Quartus",
      "Batteries: BMS architecture, balancing, high-voltage safety"
    ],
    humaines: [
      "Teamwork: multidisciplinary project with the N7 Racing Team",
      "Customer relations: internship in the technical sales department of CFIMU",
      "Adaptability: three departments discovered in a six-week internship",
      "Rigour: applying the Formula Student technical rules"
    ],
    langues: ["French and Arabic: native languages", "English: B2", "German: beginner"]
  },

  // Facultatif. Laisse vide si tu n'as pas passé les tests : la partie n'apparaît pas.
  tests: {
    mbti: "",
    belbin: ""
  },

  // Entretiens réalisés sur My Job Glasses. « appris » et « impact » sont à écrire
  // toi-même, avec ce qui a réellement été dit. Prénoms seuls, car le site est public.
  mentors: [
    { nom: "Jean-Charles", poste: "project manager and trainer in complex project management", entreprise: "Safran", date: "29 October 2025",
      interet: "This job is about managing complex projects, the step I am aiming for after my first years as a studies engineer.",
      appris: "", impact: "", fichier: "" },
    { nom: "Enzo", poste: "software and electronics validation engineer", entreprise: "Airbus Defence and Space", date: "6 November 2025",
      interet: "Equipment validation is also a useful skill in power grids, where every installation is tested before it is commissioned.",
      appris: "", impact: "", fichier: "" },
    { nom: "Ranto", poste: "Key Account Manager", entreprise: "NOF Metal Coatings", date: "",
      interet: "This career combines an engineering degree, a business school and experience in several European countries: a double skill set that is useful for starting a company.",
      appris: "", impact: "", fichier: "" }
  ],

  // Visite d'entreprise. « vu » et « echange » sont à écrire toi-même, avec tes vrais souvenirs.
  // « bilan » est un texte proposé : relis, corrige, puis mets confirme: true.
  visite: {
    entreprise: "Enedis",
    date: "9 December 2026",
    lieu: "",
    resume: "During the company visit day, I discovered Enedis, the main French distribution grid operator, and talked with the person who was guiding us.",
    vu: "A primary substation, the key facility of the distribution grid. It takes electricity from the high-voltage grid (HTB) to the medium-voltage grid (HTA). Topics covered: protection of people and property, neutral earthing systems, telecommunications (radio, fibre, satellite) and risk management, from high voltage down to extra-low voltage.",
    echange: "We talked about the job of a power grid engineer and the path electricity takes to reach the consumer. I found it interesting because this is the job I am aiming for.",
    confirme: true,
    bilan: [
      "The substation shows that a grid is not only made of lines. It is a complete system, where power, protection and telecommunications must work together. This overall view is what I am looking for with SEF.",
      "It is also a critical point: a fault in a substation can cut the supply of many customers. It must be detected and isolated, and power must be restored quickly. This work on grid protection and operation is what attracts me to the job.",
      "Finally, it helps me with my business project. Connecting an industrial site requires an understanding of these facilities, their protection systems and their risks."
    ]
  },

  stages: [
    { titre: "6-week observation internship", entreprise: "Comptoir des Fournitures Industrielles du Maghreb (CFIMU), Casablanca", dates: "June and July 2026",
      mission: "Discovery of three departments: technical sales (advice and customer relations), repairs (diagnosis and repair of industrial equipment) and logistics (stock and shipping).",
      resultat: "",
      lecon: "Communicating with customers, adapting to different jobs, organising my work and meeting deadlines.",
      pont: "I saw how a Moroccan industrial company is organised around its customers. It is a useful first experience for starting my own company one day.",
      fichier: "" }
  ],

  // Mobilité : statut "faite", "confirmée" ou "prévue". Les semaines s'additionnent toutes seules.
  mobilite: [
    { quoi: "Semester 9 at NTNU", lieu: "Trondheim, Norway", dates: "Autumn 2027", semaines: 0, statut: "Requested, waiting for an answer",
      apport: "Studying power grids in English, in a country connected to its neighbours by subsea HVDC links.", fichier: "" },
    { quoi: "Engineering studies at ENSEEIHT", lieu: "Toulouse, France", dates: "Since 2025", semaines: 0, statut: "In progress",
      apport: "Leaving Casablanca for Toulouse: adapting to a new country and a new way of studying.", fichier: "" }
  ],

  // Engagement citoyen : 40 h demandées sur les 3 ans. Les heures s'additionnent toutes seules.
  engagements: [
    { titre: "Clean walks", structure: "", dates: "", heures: 0,
      action: "I take part in clean walks, where we pick up litter along the way.", competences: "", odd: "SDG 15, life on land", fichier: "" },
    { titre: "WomeN7 day", structure: "with the N7 Racing Team", dates: "", heures: 0,
      action: "I took part with the team in this day, organised by the student programme that raises awareness of gender equality in engineering.", competences: "", odd: "SDG 5, gender equality", fichier: "" }
  ],

  activites: [
    { titre: "Football", texte: "Member of the football team of the ENSEEIHT sports association." },
    { titre: "N7 Racing Team", texte: "Member of the Electronics team, in the group that designs the school's electric race car." }
  ],

  documents: {
    cvFr: "cv-fr.pdf",             // "cv-fr.pdf"
    cvEn: "cv-en.pdf",             // "cv-en.pdf"
    lettre: "lettre-fr.pdf",
    lettreEn: "lettre-en.pdf",
    offre: "offre.pdf",
    diapos: "ppp-diapos.pdf",
    rapportStage: "",     // "rapport-stage-s6.pdf"
    certificatMjg: ""     // "certificat-my-job-glasses.pdf"
  },

  // Personnes réelles qui t'ont aidé.
  remerciements: ""
};
