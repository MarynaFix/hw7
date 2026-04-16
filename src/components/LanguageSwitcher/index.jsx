import React, { useContext } from "react";
import { LanguageContext } from "../../contex/LanguageContext";

const LanguageSwitcher = () => {
  const { toggleLanguage, language } = useContext(LanguageContext);

  return (
    <button onClick={toggleLanguage}>
      Switch language (current: {language})
    </button>
  );
};

export default LanguageSwitcher;
