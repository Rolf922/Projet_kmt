import type { Locale } from "../types/site";

export const ui = {
  de: {
    siteDescription: "Online-Deutschkurse von A1 bis C1 bei KMT Center.",
    nav: {
      home: "Startseite",
      why: "Warum KMT Center",
      courses: "Online-Kurse",
      exams: "Prüfungsvorbereitung",
      about: "Über uns",
      contact: "Kontakt",
    },
    enroll: "Jetzt anmelden",
    menu: "Menü",
    close: "Schließen",
    contactTitle: "Wie möchtest du uns erreichen?",
    existingEmail: "E-Mail · nur für bestehende Schüler",
    callback: "Rückruf vereinbaren",
    newStudentForm: "Kontaktformular · nur für Neukunden",
    liveSupport: "Online Live Support",
    unavailable: "Nicht verfügbar",
  },
  fr: {
    siteDescription: "Cours d’allemand en ligne de A1 à C1 avec KMT Center.",
    nav: {
      home: "Accueil",
      why: "Pourquoi KMT Center",
      courses: "Cours en ligne",
      exams: "Préparation aux examens",
      about: "À propos",
      contact: "Contact",
    },
    enroll: "S’inscrire",
    menu: "Menu",
    close: "Fermer",
    contactTitle: "Comment souhaitez-vous nous contacter ?",
    existingEmail: "E-mail · élèves actuels uniquement",
    callback: "Demander un rappel",
    newStudentForm: "Formulaire · nouveaux élèves uniquement",
    liveSupport: "Assistance en direct",
    unavailable: "Indisponible",
  },
} as const satisfies Record<Locale, object>;

