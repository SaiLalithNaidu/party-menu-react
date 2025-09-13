import React from "react";
import { Link } from "react-router-dom";
import "../styles/dishcard.css";

export default function DishCard({ dish, isSelected, onToggle }) {
  return (
    <div className={`dish-card ${isSelected ? "selected" : ""}`}>
      <div className="dish-left">
        <div className="dish-name-row">
          <h4 className="dish-name">{dish.name}</h4>
          <div className="type-pill">{dish.type}</div>
        </div>
        <p className="dish-desc">{dish.description}</p>
        <div className="dish-actions">
          <button onClick={onToggle} className="btn small">
            {isSelected ? "Remove" : "Add"}
          </button>
          <Link to={`/ingredient/${dish.id}`} className="btn link">
            Ingredient
          </Link>
        </div>
      </div>
      <div className="dish-right">
        {/* placeholder image */}
        <div className="dish-image">
          {dish.image ? (
            <img src={dish.image} alt={dish.name} />
          ) : (
            <div className="placeholder">{dish.name.charAt(0)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
