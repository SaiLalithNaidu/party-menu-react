import React from "react";
import "../styles/tabs.css";

export default function Tabs({ tabs, active, onChange, counts = {} }) {
  return (
    <div className="tabs">
      {tabs.map(tab => (
        <button
          key={tab}
          className={`tab ${active === tab ? "active" : ""}`}
          onClick={() => onChange(tab)}
        >
          <div className="tab-text">{tab}</div>
          <div className="tab-count">{counts[tab] || 0}</div>
        </button>
      ))}
    </div>
  );
}
