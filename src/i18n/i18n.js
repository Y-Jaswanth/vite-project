
// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      brand: "MasterCard",
      home: "Home",
      about: "About",
      contact: "Contact",
      searchPlaceholder: "Search...",
      welcome: "Welcome to your dashboard",
      description: "Manage widgets, change layout, and take a quick tour.",
      addWidget: "Add Widget",
      restartTour: "Restart Tour",
      toggleLayout: "Toggle Layout",
      language: "Language",
      widgetsTitle: "Widgets",
      emptyWidgets: "No widgets yet — add one!",
    },
  },
  fr: {
    translation: {
      brand: "MasterCard",
      home: "Accueil",
      about: "À propos",
      contact: "Contact",
      searchPlaceholder: "Rechercher...",
      welcome: "Bienvenue sur votre tableau de bord",
      description:
        "Gérez les widgets, modifiez la mise en page et faites une visite rapide.",
      addWidget: "Ajouter un widget",
      restartTour: "Redémarrer la visite",
      toggleLayout: "Changer la mise en page",
      language: "Langue",
      widgetsTitle: "Widgets",
      emptyWidgets: "Aucun widget pour le moment — ajoutez-en un !",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",              // default language
  fallbackLng: "en",      // optional: fall back to English
  interpolation: { escapeValue: false },
});

