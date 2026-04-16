import "./App.css";
import React from "react";
import LanguageSwitcher from "./components/LanguageSwitcher";
import Text from "./components/Text";

function App() {
  return (
    <div className="content">
      <LanguageSwitcher />
      <Text />
    </div>
  );
}
export default App;
