
// src/components/LanguageSwitcher.jsx
import React from "react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const isActive = (lang) => i18n.language === lang;

  return (
    <div className="lang-switcher" aria-label={t("language")}>
      <span style={{ marginRight: 8 }}>{t("language")}:</span>
      {/* EN link */}
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        aria-pressed={isActive("en")}
        className={`lang-link ${isActive("en") ? "active" : ""}`}
        style={{ marginRight: 8 }}
      >
        EN
      </button>

      {/* FR link */}
      <button
        type="button"
        onClick={() => changeLanguage("fr")}
        aria-pressed={isActive("fr")}
        className={`lang-link ${isActive("fr") ? "active" : ""}`}
      >
        FR
      </button>
    </div>
  );
}

export default LanguageSwitcher;
