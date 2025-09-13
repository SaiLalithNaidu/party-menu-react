import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import dishesData from "../data/dishes";
import "../styles/ingredient.css";

export default function IngredientPage() {
  const { dishId } = useParams();
  const id = Number(dishId);
  const dish = dishesData.find(d => d.id === id);

  const navigate = useNavigate();

  if (!dish) {
    return (
      <div className="ingredient-page container">
        <button onClick={() => navigate(-1)} className="back">Back</button>
        <h2>Dish not found</h2>
        <Link to="/">Go to Menu</Link>
      </div>
    );
  }

  return (
    <div className="ingredient-page container">
      <button onClick={() => navigate(-1)} className="back">Back</button>

      <div className="dish-header">
        <h2>{dish.name}</h2>
        <p className="muted">{dish.description}</p>
      </div>

      <div className="ingredients-card">
        <h3>Ingredients</h3>
        <ul>
          {dish.ingredients.map((ing, idx) => (
            <li key={idx}>
              <strong>{ing.name}</strong> — {ing.qty}
            </li>
          ))}
        </ul>
      </div>
      <div style={{ marginTop: 16 }}>
        <Link to="/">Back to Menu</Link>
      </div>
    </div>
  );
}
