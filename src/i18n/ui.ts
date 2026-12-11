import type { Locale } from "../types/site";

interface AboutPageCopy {
  title: string;
  eyebrow: string;
  lead: string;
  identityTitle: string;
  identityBody: string[];
  missionTitle: string;
  missionBody: string;
  philosophyTitle: string;
  philosophyBody: string;
  visionTitle: string;
  visionBody: string;
  reasonsTitle: string;
  reasons: string[];
  closingTitle: string;
  closingBody: string;
  contactCta: string;
  providerNote: string;
}

interface UiCopy {
  siteDescription: string;
  skipLink: string;
  menu: string;
  close: string;
  enroll: string;
  languageSwitcherLabel: string;
  nav: {
    home: string;
    why: string;
    courses: string;
    exams: string;
    nextIntake: string;
    about: string;
    contact: string;
  };
  contact: {
    title: string;
    existingEmail: string;
    callback: string;
    newStudentForm: string;
    liveSupport: string;
    unavailable: string;
    whatsappMessage: string;
  };
  footer: {
    legalNavigation: string;
    legal: string;
    privacy: string;
  };
  hero: {
    title: string;
    introduction: string;
    findCourse: string;
    whatsappEnrollment: string;
    bannerAlt: string;
  };
  benefits: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  courses: {
    sectionTitle: string;
    indexTitle: string;
    personalized: { title: string; description: string; perMonth: string };
    months: string;
    uponRequest: string;
    details: string;
    namePrefix: string;
    levelLabel: string;
    durationLabel: string;
    priceLabel: string;
    formatLabel: string;
    liveOnline: string;
    platformsLabel: string;
    platforms: string;
    goalsTitle: string;
    includedTitle: string;
    included: string[];
    backToCourses: string;
    enroll: string;
  };
  examPreparation: {
    sectionTitle: string;
    introduction: string;
    requestInformation: string;
    priceNotice: string;
    durationLabel: string;
    weeks: string;
    priceLabel: string;
    uponRequest: string;
    levelsTitle: string;
    featuresTitle: string;
    disclaimer: string;
    enroll: string;
  };
  nextIntake: {
    sectionTitle: string;
    pageTitle: string;
    introduction: string;
    startsOn: string;
    viewDetails: string;
    viewFlyer: string;
    enroll: string;
    flyerCaption: string;
  };
  steps: {
    title: string;
    items: string[];
  };
  learningPreview: {
    materialLabel: string;
    cardTitle: string;
    title: string;
    description: string;
    examples: Array<{ source: string; translation: string }>;
  };
  community: {
    title: string;
    description: string;
    testimonialLabel: string;
    testimonialPlaceholder: string;
  };
  finalCta: {
    title: string;
    description: string;
    action: string;
  };
  pages: {
    examPreparation: { title: string; body: string };
    about: AboutPageCopy;
    contact: { title: string; body: string };
    legal: { title: string; body: string };
    privacy: { title: string; body: string };
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
}

export const ui = {
  de: {
    siteDescription: "Online-Deutschkurse von A1 bis C1 bei KMT Center.",
    skipLink: "Zum Inhalt springen",
    menu: "Menü",
    close: "Schließen",
    enroll: "Jetzt anmelden",
    languageSwitcherLabel: "Sprache wählen",
    nav: {
      home: "Startseite",
      why: "Warum KMT Center",
      courses: "Online-Kurse",
      exams: "Prüfungsvorbereitung",
      nextIntake: "Nächster Kursstart",
      about: "Über uns",
      contact: "Kontakt",
    },
    contact: {
      title: "Wie möchtest du uns erreichen?",
      existingEmail: "E-Mail · nur für bestehende Schüler",
      callback: "Rückruf vereinbaren",
      newStudentForm: "Kontaktformular · nur für Neukunden",
      liveSupport: "Online Live Support",
      unavailable: "Nicht verfügbar",
      whatsappMessage: "Hallo KMT Center, ich interessiere mich für einen Online-Deutschkurs.",
    },
    footer: {
      legalNavigation: "Rechtliches",
      legal: "Impressum",
      privacy: "Datenschutz",
    },
    hero: {
      title: "Deutsch lernen. Online. Persönlich.",
      introduction:
        "Bei KMT Center lernst du Deutsch einfach online – in kleinen Gruppen, mit engagierten Lehrkräften, von A1 bis C1.",
      findCourse: "Online-Kurs finden",
      whatsappEnrollment: "Per WhatsApp anmelden",
      bannerAlt: "Teilnehmerin lernt online am Laptop mit KMT Center.",
    },
    benefits: {
      title: "Warum KMT Center?",
      items: [
        {
          title: "Live statt allein",
          description: "Interaktive Online-Kurse mit echten Lehrkräften.",
        },
        {
          title: "Persönlich begleitet",
          description: "Klare Rückmeldungen und individuelle Unterstützung.",
        },
        {
          title: "Flexibel von überall",
          description: "Lerne dort, wo es für dich am besten passt.",
        },
        {
          title: "WhatsApp Support",
          description: "Kurze Wege für Fragen, Material und Anmeldung.",
        },
      ],
    },
    courses: {
      sectionTitle: "Dein Niveau. Dein nächster Schritt.",
      indexTitle: "Online-Deutschkurse",
      personalized: {
        title: "Individuelle Deutschkurse",
        description:
          "Lerne online mit Inhalten, die zu deinen Zielen und deinem Sprachniveau passen.",
        perMonth: "pro Monat",
      },
      months: "Monate",
      uponRequest: "Auf Anfrage",
      details: "Kursdetails",
      namePrefix: "Deutsch",
      levelLabel: "Niveau",
      durationLabel: "Dauer",
      priceLabel: "Kursgebühr",
      formatLabel: "Format",
      liveOnline: "100 % online · Live-Unterricht",
      platformsLabel: "Virtueller Unterricht",
      platforms: "Je nach Kurs über Zoom, Microsoft Teams oder Google Meet.",
      goalsTitle: "Das kannst du nach dem Kurs",
      includedTitle: "So lernst du bei KMT Center",
      included: [
        "Live-Unterricht mit einer echten Lehrkraft",
        "Klare Lernmaterialien und strukturierte Übungen",
        "Regelmäßige Sprechpraxis in der Gruppe",
        "Unterstützung und Kursinformationen über WhatsApp",
      ],
      backToCourses: "Alle Online-Kurse",
      enroll: "Kurs über WhatsApp anfragen",
    },
    examPreparation: {
      sectionTitle: "Online-Prüfungsvorbereitung",
      introduction: "Realistische Simulationen, strukturierte Übungen und persönliches Feedback.",
      requestInformation: "Informationen anfragen",
      priceNotice: "A1 bis B2: {price} · C1/TestDaF: auf Anfrage",
      durationLabel: "Dauer",
      weeks: "Wochen",
      priceLabel: "Preis (A1 bis B2)",
      uponRequest: "Auf Anfrage",
      levelsTitle: "Prüfungsvorbereitung nach Niveau",
      featuresTitle: "Darauf bereitest du dich vor",
      disclaimer: "Die Vorbereitung unterstützt dich gezielt bei deiner Prüfung.",
      enroll: "Vorbereitung über WhatsApp anfragen",
    },
    nextIntake: {
      sectionTitle: "Dein nächster Kursstart",
      pageTitle: "Nächster Kursstart",
      introduction:
        "Sichere dir deinen Platz in der nächsten Runde unserer 100 % online durchgeführten Deutschkurse.",
      startsOn: "Die Kurse beginnen am",
      viewDetails: "Kursstart ansehen",
      viewFlyer: "Flyer in voller Größe öffnen",
      enroll: "Platz über WhatsApp anfragen",
      flyerCaption: "Aktueller KMT-Center-Flyer zur nächsten Kursrunde.",
    },
    steps: {
      title: "In 4 Schritten im Kurs",
      items: ["Niveau wählen", "Per WhatsApp anmelden", "Zugang erhalten", "Online lernen"],
    },
    learningPreview: {
      materialLabel: "Kursmaterial",
      cardTitle: "Verben vergleichen",
      title: "Verstehen statt nur auswendig lernen.",
      description: "Übersichtliche Materialien begleiten jede Live-Session.",
      examples: [
        { source: "machen", translation: "faire" },
        { source: "lernen", translation: "apprendre" },
        { source: "sprechen", translation: "parler" },
      ],
    },
    community: {
      title: "Gemeinsam dranbleiben.",
      description: "Fragen stellen, Materialien erhalten und mit deiner Gruppe verbunden bleiben.",
      testimonialLabel: "Dein Lernalltag",
      testimonialPlaceholder:
        "Live-Unterricht, strukturierte Übungen und WhatsApp-Support greifen ineinander, damit du regelmäßig weiterlernst.",
    },
    finalCta: {
      title: "Bereit für dein Deutsch?",
      description: "Finde deinen Online-Kurs und starte mit KMT Center.",
      action: "Jetzt anmelden",
    },
    pages: {
      examPreparation: {
        title: "Online-Prüfungsvorbereitung",
        body: "Sechs Wochen gezielte Online-Vorbereitung für A1 bis B2 sowie C1/TestDaF auf Anfrage.",
      },
      about: {
        title: "Über KMT Center",
        eyebrow: "Weil Deutsch ein Leben verändert.",
        lead: "KMT Center ist ein modernes Online-Sprachlernzentrum für Deutschkurse und gezielte Prüfungsvorbereitung.",
        identityTitle: "Wer wir sind",
        identityBody: [
          "Wir unterstützen Menschen dabei, ihre Deutschkenntnisse zu verbessern, persönliche Ziele zu erreichen und neue berufliche sowie akademische Perspektiven zu entdecken.",
          "Unsere Live-Online-Kurse reichen regulär von A1 bis B2; C1 ist auf Anfrage verfügbar. Darüber hinaus bereiten wir Lernende gezielt auf die Prüfungsformate von Goethe-Institut, telc, ÖSD, ECL und TestDaF vor.",
        ],
        missionTitle: "Unsere Mission",
        missionBody:
          "Sprache öffnet Türen. Deshalb vermitteln wir nicht nur Deutsch, sondern stärken unsere Lernenden darin, selbstbewusst zu kommunizieren, Herausforderungen zu meistern und ihre Zukunft aktiv zu gestalten.",
        philosophyTitle: "Unsere Lernphilosophie",
        philosophyBody:
          "Die Lernenden stehen bei uns im Mittelpunkt. Strukturierter Live-Unterricht, praxisnahe Übungen, persönliche Begleitung und klare Lernziele helfen dabei, Deutsch im Alltag, im Studium und im Beruf sicher anzuwenden.",
        visionTitle: "Unsere Vision",
        visionBody:
          "Wir bauen eine starke Lerngemeinschaft auf, in der motivierte Deutschlernende sich sprachlich und persönlich weiterentwickeln und ihre Ziele mit Disziplin, Engagement und der richtigen Unterstützung erreichen.",
        reasonsTitle: "Warum KMT Center?",
        reasons: [
          "Live-Online-Deutschkurse von A1 bis B2; C1 auf Anfrage",
          "Gezielte Vorbereitung auf anerkannte Prüfungsformate",
          "Klare Lernziele und strukturierter Unterricht",
          "Praxisorientierte Übungen für Alltag, Studium und Beruf",
          "Persönliche Begleitung und kontinuierliche Unterstützung",
        ],
        closingTitle: "Mehr als Deutsch lernen. Zukunft gestalten.",
        closingBody: "Lerne Deutsch. Entwickle dich weiter. Gestalte deine Zukunft.",
        contactCta: "Mit uns sprechen",
        providerNote:
          "Die genannten Prüfungsanbieter sind unabhängige Institutionen. Ihre Nennung beschreibt die Prüfungsformate, auf die KMT Center vorbereitet, und bedeutet keine offizielle Partnerschaft.",
      },
      contact: {
        title: "Kontakt",
        body: "Du interessierst dich für einen Kurs oder eine Prüfungsvorbereitung? Kontaktiere KMT Center direkt per WhatsApp, Telefon oder E-Mail.",
      },
      legal: {
        title: "Impressum",
        body: "Die rechtlich geprüften Angaben werden vor der Veröffentlichung ergänzt.",
      },
      privacy: {
        title: "Datenschutz",
        body: "Die Datenschutzerklärung wird an die tatsächlich eingesetzten Dienste und Datenflüsse angepasst.",
      },
    },
    notFound: {
      title: "Seite nicht gefunden",
      body: "Diese Seite wurde nicht gefunden.",
      home: "Zur Startseite",
    },
  },
  fr: {
    siteDescription: "Cours d’allemand en ligne de A1 à C1 avec KMT Center.",
    skipLink: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    enroll: "S’inscrire",
    languageSwitcherLabel: "Choisir la langue",
    nav: {
      home: "Accueil",
      why: "Pourquoi KMT Center",
      courses: "Cours en ligne",
      exams: "Préparation aux examens",
      nextIntake: "Prochaine rentrée",
      about: "À propos",
      contact: "Contact",
    },
    contact: {
      title: "Comment souhaitez-vous nous contacter ?",
      existingEmail: "E-mail · élèves actuels uniquement",
      callback: "Demander un rappel",
      newStudentForm: "Formulaire · nouveaux élèves uniquement",
      liveSupport: "Assistance en direct",
      unavailable: "Indisponible",
      whatsappMessage:
        "Bonjour KMT Center, je souhaite recevoir des informations sur vos cours d’allemand en ligne.",
    },
    footer: {
      legalNavigation: "Informations légales",
      legal: "Mentions légales",
      privacy: "Confidentialité",
    },
    hero: {
      title: "Apprendre l’allemand. En ligne. Ensemble.",
      introduction:
        "Chez KMT Center, apprends l’allemand en ligne, en petits groupes et avec des enseignants engagés, du niveau A1 au C1.",
      findCourse: "Trouver mon cours",
      whatsappEnrollment: "S’inscrire par WhatsApp",
      bannerAlt: "Apprenante suivant un cours en ligne sur son ordinateur avec KMT Center.",
    },
    benefits: {
      title: "Pourquoi KMT Center ?",
      items: [
        {
          title: "Des cours en direct",
          description: "Des cours interactifs avec de vrais enseignants.",
        },
        {
          title: "Un suivi personnel",
          description: "Des retours clairs et un accompagnement individuel.",
        },
        {
          title: "Depuis partout",
          description: "Apprends où que tu sois, selon tes possibilités.",
        },
        {
          title: "Support WhatsApp",
          description: "Questions, ressources et inscriptions simplement.",
        },
      ],
    },
    courses: {
      sectionTitle: "Ton niveau. Ta prochaine étape.",
      indexTitle: "Cours d’allemand en ligne",
      personalized: {
        title: "Cours personnalisés",
        description:
          "Apprends l’allemand en ligne avec un programme adapté à tes objectifs et à ton niveau.",
        perMonth: "par mois",
      },
      months: "mois",
      uponRequest: "Sur demande",
      details: "Détails du cours",
      namePrefix: "Allemand",
      levelLabel: "Niveau",
      durationLabel: "Durée",
      priceLabel: "Tarif du cours",
      formatLabel: "Format",
      liveOnline: "100 % en ligne · cours en direct",
      platformsLabel: "Classe virtuelle",
      platforms: "Selon le cours, sur Zoom, Microsoft Teams ou Google Meet.",
      goalsTitle: "Ce que tu sauras faire après le cours",
      includedTitle: "Comment tu apprends chez KMT Center",
      included: [
        "Cours en direct avec un véritable enseignant",
        "Supports clairs et exercices structurés",
        "Pratique régulière de l’expression orale en groupe",
        "Accompagnement et informations par WhatsApp",
      ],
      backToCourses: "Tous les cours en ligne",
      enroll: "Demander ce cours sur WhatsApp",
    },
    examPreparation: {
      sectionTitle: "Préparation aux examens en ligne",
      introduction:
        "Des simulations réalistes, des exercices structurés et des retours personnalisés.",
      requestInformation: "Demander des informations",
      priceNotice: "A1 à B2 : {price} · C1/TestDaF : sur demande",
      durationLabel: "Durée",
      weeks: "semaines",
      priceLabel: "Tarif (A1 à B2)",
      uponRequest: "Sur demande",
      levelsTitle: "Préparation selon ton examen",
      featuresTitle: "Ce que comprend la préparation",
      disclaimer: "La préparation t’accompagne de façon ciblée.",
      enroll: "Demander la préparation sur WhatsApp",
    },
    nextIntake: {
      sectionTitle: "Ta prochaine rentrée",
      pageTitle: "Prochaine rentrée",
      introduction:
        "Réserve ta place pour la prochaine session de nos cours d’allemand 100 % en ligne.",
      startsOn: "Les cours commencent le",
      viewDetails: "Voir la prochaine rentrée",
      viewFlyer: "Ouvrir le flyer en grand",
      enroll: "Réserver ma place par WhatsApp",
      flyerCaption: "Flyer actuel de la prochaine rentrée KMT Center.",
    },
    steps: {
      title: "Commencer en 4 étapes",
      items: [
        "Choisir son niveau",
        "S’inscrire par WhatsApp",
        "Recevoir son accès",
        "Apprendre en ligne",
      ],
    },
    learningPreview: {
      materialLabel: "Support de cours",
      cardTitle: "Comparer les verbes",
      title: "Comprendre plutôt que mémoriser.",
      description: "Des supports clairs accompagnent chaque cours en direct.",
      examples: [
        { source: "machen", translation: "faire" },
        { source: "lernen", translation: "apprendre" },
        { source: "sprechen", translation: "parler" },
      ],
    },
    community: {
      title: "Avancer ensemble.",
      description: "Pose tes questions, reçois tes supports et reste en contact avec ton groupe.",
      testimonialLabel: "Ton apprentissage au quotidien",
      testimonialPlaceholder:
        "Cours en direct, exercices structurés et accompagnement WhatsApp se complètent pour t’aider à progresser régulièrement.",
    },
    finalCta: {
      title: "Prêt à améliorer ton allemand ?",
      description: "Trouve ton cours en ligne et commence avec KMT Center.",
      action: "S’inscrire maintenant",
    },
    pages: {
      examPreparation: {
        title: "Préparation aux examens en ligne",
        body: "Six semaines de préparation ciblée en ligne pour A1 à B2, ainsi que C1/TestDaF sur demande.",
      },
      about: {
        title: "À propos de KMT Center",
        eyebrow: "Parce que l’allemand peut changer une vie.",
        lead: "KMT Center est un centre moderne d’apprentissage en ligne, spécialisé dans les cours d’allemand et la préparation ciblée aux examens.",
        identityTitle: "Qui sommes-nous ?",
        identityBody: [
          "Nous aidons nos apprenants à améliorer leur allemand, à atteindre leurs objectifs personnels et à découvrir de nouvelles perspectives professionnelles et universitaires.",
          "Nos cours en ligne et en direct couvrent régulièrement les niveaux A1 à B2 ; le niveau C1 est proposé sur demande. Nous préparons également aux formats d’examen du Goethe-Institut, de telc, de l’ÖSD, de l’ECL et du TestDaF.",
        ],
        missionTitle: "Notre mission",
        missionBody:
          "Une langue ouvre des portes. Notre mission ne consiste donc pas seulement à enseigner l’allemand, mais aussi à aider chacun à communiquer avec assurance, à surmonter les difficultés et à construire activement son avenir.",
        philosophyTitle: "Notre approche pédagogique",
        philosophyBody:
          "L’apprenant est au centre de notre méthode. Des cours structurés en direct, des exercices pratiques, un accompagnement personnel et des objectifs clairs permettent d’utiliser l’allemand avec confiance au quotidien, dans les études et au travail.",
        visionTitle: "Notre vision",
        visionBody:
          "Nous voulons construire une communauté d’apprentissage forte, où chaque personne motivée peut progresser sur les plans linguistique et personnel grâce à la discipline, à l’engagement et à un accompagnement adapté.",
        reasonsTitle: "Pourquoi choisir KMT Center ?",
        reasons: [
          "Cours d’allemand en ligne et en direct de A1 à B2 ; C1 sur demande",
          "Préparation ciblée à des formats d’examens reconnus",
          "Objectifs clairs et cours structurés",
          "Exercices pratiques pour le quotidien, les études et le travail",
          "Suivi personnel et accompagnement continu",
        ],
        closingTitle: "Plus qu’apprendre l’allemand : construire son avenir.",
        closingBody: "Apprends l’allemand. Progresse. Construis ton avenir.",
        contactCta: "Échanger avec nous",
        providerNote:
          "Les organismes d’examen cités sont des institutions indépendantes. Leur mention indique les formats auxquels KMT Center prépare et ne constitue pas une affiliation officielle.",
      },
      contact: {
        title: "Contact",
        body: "Tu souhaites rejoindre un cours ou préparer un examen ? Contacte directement KMT Center par WhatsApp, téléphone ou e-mail.",
      },
      legal: {
        title: "Mentions légales",
        body: "Les informations vérifiées juridiquement seront ajoutées avant la publication.",
      },
      privacy: {
        title: "Confidentialité",
        body: "La politique sera adaptée aux services et traitements de données réellement utilisés.",
      },
    },
    notFound: {
      title: "Page introuvable",
      body: "Cette page est introuvable.",
      home: "Retour à l’accueil",
    },
  },
  en: {
    siteDescription: "Online German courses from A1 to C1 at KMT Center.",
    skipLink: "Skip to content",
    menu: "Menu",
    close: "Close",
    enroll: "Enroll now",
    languageSwitcherLabel: "Choose language",
    nav: {
      home: "Home",
      why: "Why KMT Center",
      courses: "Online courses",
      exams: "Exam preparation",
      nextIntake: "Next intake",
      about: "About us",
      contact: "Contact",
    },
    contact: {
      title: "How would you like to contact us?",
      existingEmail: "Email · current students only",
      callback: "Request a callback",
      newStudentForm: "Contact form · new students only",
      liveSupport: "Online live support",
      unavailable: "Unavailable",
      whatsappMessage:
        "Hello KMT Center, I would like information about your online German courses.",
    },
    footer: {
      legalNavigation: "Legal information",
      legal: "Legal notice",
      privacy: "Privacy",
    },
    hero: {
      title: "Learn German. Online. Personally.",
      introduction:
        "Learn German online with KMT Center in small groups, with dedicated teachers, from A1 to C1.",
      findCourse: "Find an online course",
      whatsappEnrollment: "Enroll via WhatsApp",
      bannerAlt: "Learner attending an online KMT Center course on her laptop.",
    },
    benefits: {
      title: "Why KMT Center?",
      items: [
        {
          title: "Live, not alone",
          description: "Interactive online courses with real teachers.",
        },
        {
          title: "Personal guidance",
          description: "Clear feedback and individual support.",
        },
        {
          title: "Flexible from anywhere",
          description: "Learn wherever works best for you.",
        },
        {
          title: "WhatsApp support",
          description: "A simple way to ask questions, receive materials, and enroll.",
        },
      ],
    },
    courses: {
      sectionTitle: "Your level. Your next step.",
      indexTitle: "Online German courses",
      personalized: {
        title: "Personalised German courses",
        description: "Learn German online with a programme tailored to your goals and level.",
        perMonth: "per month",
      },
      months: "months",
      uponRequest: "On request",
      details: "Course details",
      namePrefix: "German",
      levelLabel: "Level",
      durationLabel: "Duration",
      priceLabel: "Course fee",
      formatLabel: "Format",
      liveOnline: "100% online · live classes",
      platformsLabel: "Virtual classroom",
      platforms: "Depending on the course, via Zoom, Microsoft Teams, or Google Meet.",
      goalsTitle: "What you will be able to do",
      includedTitle: "How you learn at KMT Center",
      included: [
        "Live classes with a real teacher",
        "Clear learning materials and structured practice",
        "Regular speaking practice with your group",
        "Support and course information via WhatsApp",
      ],
      backToCourses: "All online courses",
      enroll: "Ask about this course on WhatsApp",
    },
    examPreparation: {
      sectionTitle: "Online exam preparation",
      introduction: "Realistic simulations, structured exercises, and personal feedback.",
      requestInformation: "Request information",
      priceNotice: "A1 to B2: {price} · C1/TestDaF: on request",
      durationLabel: "Duration",
      weeks: "weeks",
      priceLabel: "Price (A1 to B2)",
      uponRequest: "On request",
      levelsTitle: "Preparation for your exam level",
      featuresTitle: "What the preparation includes",
      disclaimer: "The course provides targeted exam preparation.",
      enroll: "Ask about exam preparation on WhatsApp",
    },
    nextIntake: {
      sectionTitle: "Your next course intake",
      pageTitle: "Next intake",
      introduction: "Reserve your place in the next round of our 100% online German courses.",
      startsOn: "Classes start on",
      viewDetails: "View the next intake",
      viewFlyer: "Open the full-size flyer",
      enroll: "Reserve my place via WhatsApp",
      flyerCaption: "Current KMT Center flyer for the next course intake.",
    },
    steps: {
      title: "Start your course in 4 steps",
      items: ["Choose your level", "Enroll via WhatsApp", "Receive access", "Learn online"],
    },
    learningPreview: {
      materialLabel: "Course material",
      cardTitle: "Compare verbs",
      title: "Understand instead of just memorizing.",
      description: "Clear learning materials support every live session.",
      examples: [
        { source: "machen", translation: "to do" },
        { source: "lernen", translation: "to learn" },
        { source: "sprechen", translation: "to speak" },
      ],
    },
    community: {
      title: "Keep progressing together.",
      description: "Ask questions, receive materials, and stay connected with your group.",
      testimonialLabel: "Your learning routine",
      testimonialPlaceholder:
        "Live classes, structured practice, and WhatsApp support work together to help you keep progressing.",
    },
    finalCta: {
      title: "Ready to improve your German?",
      description: "Find your online course and get started with KMT Center.",
      action: "Enroll now",
    },
    pages: {
      examPreparation: {
        title: "Online exam preparation",
        body: "Six weeks of focused online preparation for A1 to B2, with C1/TestDaF available on request.",
      },
      about: {
        title: "About KMT Center",
        eyebrow: "Because German can change a life.",
        lead: "KMT Center is a modern online language-learning centre specialising in German courses and focused exam preparation.",
        identityTitle: "Who we are",
        identityBody: [
          "We help learners improve their German, achieve personal goals, and discover new professional and academic opportunities.",
          "Our live online courses regularly cover levels A1 to B2, with C1 available on request. We also provide focused preparation for Goethe-Institut, telc, ÖSD, ECL, and TestDaF exam formats.",
        ],
        missionTitle: "Our mission",
        missionBody:
          "Language opens doors. We therefore do more than teach German: we help learners communicate with confidence, overcome challenges, and take an active role in shaping their future.",
        philosophyTitle: "Our learning approach",
        philosophyBody:
          "Learners are at the heart of our approach. Structured live teaching, practical exercises, personal guidance, and clear learning goals build the confidence to use German in everyday life, education, and the workplace.",
        visionTitle: "Our vision",
        visionBody:
          "We aim to build a strong learning community where motivated German learners can grow both linguistically and personally through discipline, commitment, and the right support.",
        reasonsTitle: "Why KMT Center?",
        reasons: [
          "Live online German courses from A1 to B2, with C1 on request",
          "Focused preparation for recognised exam formats",
          "Clear learning goals and structured teaching",
          "Practical exercises for everyday, academic, and professional settings",
          "Personal guidance and continuous support",
        ],
        closingTitle: "More than learning German. Shape your future.",
        closingBody: "Learn German. Keep growing. Shape your future.",
        contactCta: "Talk to us",
        providerNote:
          "The exam providers named are independent institutions. Their inclusion describes the formats KMT Center prepares learners for and does not imply an official affiliation.",
      },
      contact: {
        title: "Contact",
        body: "Would you like to join a course or prepare for an exam? Contact KMT Center directly via WhatsApp, phone, or email.",
      },
      legal: {
        title: "Legal notice",
        body: "Legally reviewed information will be added before publication.",
      },
      privacy: {
        title: "Privacy",
        body: "The policy will be adapted to the services and data processing actually used.",
      },
    },
    notFound: {
      title: "Page not found",
      body: "This page could not be found.",
      home: "Back to home",
    },
  },
} as const satisfies Record<Locale, UiCopy>;
