import React, { useContext } from "react";
import { LanguageContext } from "../../contex/LanguageContext";

const Text = () => {
  const { language } = useContext(LanguageContext);

  const texts = {
    en: "Hello!",
    ru: "Привет!",
  };

  return <h1>{texts[language]}</h1>;
};

export default Text;
