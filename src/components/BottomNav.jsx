import React from "react";
import Icon from "./Icon";
import "./BottomNav.css";

function BottomNav({ t, rtl, activeTab, selectTab }) {
  const items = [
    { id: "explore", label: t.explore, icon: "home" },
    { id: "donate", label: t.donate, icon: "plus" },
    { id: "requests", label: t.requests, icon: "clipboard" },
    { id: "profile", label: t.profile, icon: "user" },
  ];

  return (
    <nav className="bottom-nav" aria-label={rtl ? "التنقل الرئيسي" : "Main navigation"}>
      {items.map((item) => (
        <button key={item.id} className={`nav-item${activeTab === item.id ? " active" : ""}`} onClick={() => selectTab(item.id)}>
          <Icon name={item.icon} size={21} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
