import React from "react";
import { Routes, Route } from "react-router-dom";
import MenuPage from "./pages/MenuPage";
import IngredientPage from "./pages/IngredientPage";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/ingredient/:dishId" element={<IngredientPage />} />
      </Routes>
    </div>
  );
}
