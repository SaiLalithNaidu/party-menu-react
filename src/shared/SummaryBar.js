import React from "react";
import "../styles/summary.css";

export default function SummaryBar({ countsPerTab, total }) {
  return (
    <div className="summary-bar">
      <div className="counts">
        {Object.entries(countsPerTab).map(([tab, count]) => (
          <div key={tab} className="count-item">
            <div className="count-tab">{tab}</div>
            <div className="count-num">{count}</div>
          </div>
        ))}
      </div>
      <div className="summary-right">
        <div className="total">Total selected: <strong>{total}</strong></div>
        <button className="btn primary" onClick={() => alert(`Continuing with ${total} dish(es).`)}>
          Continue
        </button>
      </div>
    </div>
  );
}
