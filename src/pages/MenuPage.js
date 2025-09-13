import React, { useMemo, useState } from "react";
import dishesData from "../data/dishes";
import Tabs from "../shared/Tabs";
import DishCard from "../shared/DishCard";
import SearchBar from "../shared/SearchBar";
import SummaryBar from "../shared/SummaryBar";
import "../styles/menu.css";

const MEAL_TABS = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // toggle selection
  const toggleSelect = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // dishes filtered by active tab, search, and veg/non-veg filters
  const filteredDishes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return dishesData.filter(d => {
      if (d.mealType !== activeTab) return false;
      if (!vegFilter && d.type === "VEG") return false;
      if (!nonVegFilter && d.type === "NON-VEG") return false;
      if (term && !d.name.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [activeTab, searchTerm, vegFilter, nonVegFilter]);

  // counts per tab
  const countsPerTab = useMemo(() => {
    const counts = {};
    MEAL_TABS.forEach(tab => {
      counts[tab] = dishesData.filter(d => d.mealType === tab && selectedIds.has(d.id)).length;
    });
    return counts;
  }, [selectedIds]);

  return (
    <div className="menu-page container">
      <h1 className="title">Party Menu Selection</h1>

      <SearchBar
        value={searchTerm}
        onChange={(v) => setSearchTerm(v)}
        placeholder={`Search dishes in ${activeTab}`}
      />

      <div className="filters-row">
        <div className="toggles">
          <label>
            <input type="checkbox" checked={vegFilter} onChange={() => setVegFilter(v => !v)} />
            Veg
          </label>
          <label>
            <input type="checkbox" checked={nonVegFilter} onChange={() => setNonVegFilter(v => !v)} />
            Non-Veg
          </label>
        </div>
        <div className="selected-count">Selected total: {selectedIds.size}</div>
      </div>

      <Tabs
        tabs={MEAL_TABS}
        active={activeTab}
        onChange={(t) => {
          setActiveTab(t);
          setSearchTerm(""); // reset search when changing tab (common UX)
        }}
        counts={countsPerTab}
      />

      <div className="dish-list">
        {filteredDishes.length === 0 && (
          <div className="empty">No dishes match your search/filters.</div>
        )}
        {filteredDishes.map(d => (
          <DishCard
            key={d.id}
            dish={d}
            isSelected={selectedIds.has(d.id)}
            onToggle={() => toggleSelect(d.id)}
          />
        ))}
      </div>

      <SummaryBar
        countsPerTab={countsPerTab}
        total={selectedIds.size}
      />
    </div>
  );
}
