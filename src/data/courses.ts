import type { Course } from "../types/site";

export const personalizedCourseMonthlyPriceFcfa = 100_000;

export const courses: Course[] = [
  {
    level: "A1",
    levelName: { de: "Anfänger", fr: "Débutant", en: "Beginner" },
    description: {
      de: "Dein sicherer Einstieg ins Deutsche.",
      fr: "Construis des bases solides pour tes premiers échanges en allemand.",
      en: "Build a solid foundation for your first conversations in German.",
    },
    overview: {
      de: "Im A1-Kurs lernst du, vertraute Ausdrücke zu verstehen und dich in einfachen Alltagssituationen verständlich zu machen.",
      fr: "Le cours A1 t’aide à comprendre des expressions familières et à communiquer dans des situations quotidiennes très simples.",
      en: "The A1 course helps you understand familiar expressions and communicate in very simple everyday situations.",
    },
    outcomes: {
      de: [
        "dich vorstellen und Angaben wie Name, Alter und Herkunft machen",
        "einfache Fragen stellen und beantworten",
        "häufige Alltagsausdrücke verstehen und verwenden",
        "dich verständigen, wenn dein Gegenüber langsam und deutlich spricht",
      ],
      fr: [
        "te présenter et donner ton nom, ton âge et ton origine",
        "poser des questions simples et y répondre",
        "comprendre et utiliser des expressions courantes",
        "communiquer avec une personne qui parle lentement et clairement",
      ],
      en: [
        "introduce yourself and give your name, age, and background",
        "ask and answer simple questions",
        "understand and use common everyday expressions",
        "communicate when the other person speaks slowly and clearly",
      ],
    },
    durationMonths: 2,
    priceFcfa: 100_000,
  },
  {
    level: "A2",
    levelName: { de: "Grundlegende Kenntnisse", fr: "Élémentaire", en: "Elementary" },
    description: {
      de: "Mehr Sicherheit für vertraute Alltagssituationen.",
      fr: "Gagne en aisance dans les situations courantes du quotidien.",
      en: "Become more confident in familiar everyday situations.",
    },
    overview: {
      de: "Im A2-Kurs erweiterst du deinen Wortschatz und lernst, kurze Gespräche über vertraute Themen zu führen.",
      fr: "Le cours A2 développe ton vocabulaire et ta capacité à échanger simplement sur des sujets familiers.",
      en: "The A2 course expands your vocabulary and helps you hold simple conversations about familiar topics.",
    },
    outcomes: {
      de: [
        "über Familie, Arbeit, Einkaufen und Freizeit sprechen",
        "einfache Aufgaben und Gespräche im Alltag bewältigen",
        "nach dem Weg fragen und eine Wegbeschreibung geben",
        "deine Umgebung, Bedürfnisse und Aktivitäten kurz beschreiben",
      ],
      fr: [
        "échanger sur la famille, le travail, les achats et les loisirs",
        "accomplir des tâches et tenir des échanges simples au quotidien",
        "demander ou indiquer un chemin",
        "décrire brièvement ton environnement, tes besoins et tes activités",
      ],
      en: [
        "talk about family, work, shopping, and leisure",
        "handle simple everyday tasks and exchanges",
        "ask for and give directions",
        "briefly describe your surroundings, needs, and activities",
      ],
    },
    durationMonths: 2,
    priceFcfa: 100_000,
  },
  {
    level: "B1",
    levelName: { de: "Mittelstufe", fr: "Intermédiaire", en: "Intermediate" },
    description: {
      de: "Selbstständig kommunizieren und den Alltag meistern.",
      fr: "Communique de façon autonome dans la vie quotidienne.",
      en: "Communicate independently in everyday life.",
    },
    overview: {
      de: "Im B1-Kurs lernst du, die wichtigsten Inhalte klarer Standardsprache zu verstehen und dich in vielen Alltagssituationen selbstständig auszudrücken.",
      fr: "Le cours B1 te permet de comprendre l’essentiel d’un langage clair et de t’exprimer avec autonomie dans de nombreuses situations.",
      en: "The B1 course helps you understand the main points of clear standard language and express yourself independently in many situations.",
    },
    outcomes: {
      de: [
        "die Hauptpunkte klarer Gespräche und Texte verstehen",
        "die meisten Situationen auf Reisen selbstständig bewältigen",
        "über Erfahrungen, Ereignisse, Wünsche und Ziele sprechen",
        "Pläne und Meinungen einfach und zusammenhängend begründen",
      ],
      fr: [
        "comprendre les points essentiels de conversations et de textes clairs",
        "être autonome dans la plupart des situations de voyage",
        "raconter des expériences et parler de tes projets ou objectifs",
        "expliquer simplement une opinion ou un projet",
      ],
      en: [
        "understand the main points of clear conversations and texts",
        "handle most situations encountered while travelling",
        "describe experiences and talk about plans or goals",
        "explain an opinion or plan in a simple, connected way",
      ],
    },
    durationMonths: 2,
    priceFcfa: 110_000,
    featured: true,
  },
  {
    level: "B2",
    levelName: {
      de: "Gute Mittelstufe",
      fr: "Intermédiaire avancé",
      en: "Upper intermediate",
    },
    description: {
      de: "Komplexe Themen verstehen und sicher argumentieren.",
      fr: "Comprends des contenus complexes et défends clairement ton point de vue.",
      en: "Understand complex content and express your point of view clearly.",
    },
    overview: {
      de: "Im B2-Kurs entwickelst du mehr sprachliche Sicherheit, um komplexere Inhalte zu verstehen und spontan an Gesprächen teilzunehmen.",
      fr: "Le cours B2 développe la fluidité et la précision nécessaires pour comprendre des sujets complexes et participer spontanément à une conversation.",
      en: "The B2 course develops the fluency and precision needed to understand complex topics and take part in conversations spontaneously.",
    },
    outcomes: {
      de: [
        "die Hauptinhalte komplexer Texte und Diskussionen verstehen",
        "flüssiger und spontaner an Gesprächen teilnehmen",
        "einen Standpunkt erklären und Vor- und Nachteile abwägen",
        "detaillierte, klar strukturierte Texte verfassen",
      ],
      fr: [
        "comprendre les idées principales de textes et discussions complexes",
        "interagir avec davantage de fluidité et de spontanéité",
        "développer un point de vue et comparer des avantages et inconvénients",
        "rédiger des textes détaillés et clairement structurés",
      ],
      en: [
        "understand the main ideas of complex texts and discussions",
        "interact with greater fluency and spontaneity",
        "develop a point of view and weigh advantages and disadvantages",
        "write detailed, clearly structured texts",
      ],
    },
    durationMonths: 2,
    priceFcfa: 120_000,
  },
  {
    level: "C1",
    levelName: { de: "Fortgeschritten", fr: "Avancé", en: "Advanced" },
    description: {
      de: "Präzise, flexibel und differenziert kommunizieren.",
      fr: "Exprime-toi avec fluidité, précision et nuance.",
      en: "Communicate fluently, precisely, and with nuance.",
    },
    overview: {
      de: "Im C1-Kurs arbeitest du an einem flexiblen und präzisen Sprachgebrauch für Studium, Beruf und anspruchsvolle Alltagssituationen.",
      fr: "Le cours C1 développe un usage souple et précis de l’allemand pour les études, la vie professionnelle et les situations exigeantes.",
      en: "The C1 course develops flexible and precise German for academic, professional, and demanding everyday contexts.",
    },
    outcomes: {
      de: [
        "lange und anspruchsvolle Texte verstehen",
        "implizite Bedeutungen und feine Unterschiede erfassen",
        "dich flüssig, präzise und situationsgerecht ausdrücken",
        "Deutsch flexibel in Studium, Beruf und Gesellschaft einsetzen",
      ],
      fr: [
        "comprendre des textes longs et exigeants",
        "saisir les significations implicites et les nuances",
        "t’exprimer avec fluidité, précision et souplesse",
        "utiliser l’allemand efficacement dans les études et la vie professionnelle",
      ],
      en: [
        "understand long and demanding texts",
        "recognise implicit meaning and subtle distinctions",
        "express yourself fluently, precisely, and flexibly",
        "use German effectively in academic and professional life",
      ],
    },
    durationMonths: 2.5,
    priceFcfa: null,
  },
];
