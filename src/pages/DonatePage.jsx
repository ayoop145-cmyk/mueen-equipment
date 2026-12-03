import React from "react";
import Icon from "../components/Icon";
import "./DonatePage.css";

function DonatePage({ t, setActiveTab }) {
  return (
    <div className="feature-panel">
      <div className="empty-icon"><Icon name="heart" size={27} /></div>
      <p>{t.donateHelp}</p>
      <button onClick={() => setActiveTab("explore")}>{t.donateAction}</button>
    </div>
  );
}

export default DonatePage;
