import { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";
import RecipeModal from "./RecipeModal";
import RecipeForm from "./RecipeForm";
import { INITIAL_RECIPES } from "../data/recipes";
import "./RecipeApp.css";

const VARIANTS = ["grid", "list", "minimal", "detailed"];
const VARIANT_LABELS = { grid: "Cuadrícula", list: "Lista", minimal: "Minimal", detailed: "Detallada" };

function loadRecipes() {
  try {
    const stored = localStorage.getItem("recipes");
    return stored ? JSON.parse(stored) : INITIAL_RECIPES;
  } catch {
    return INITIAL_RECIPES;
  }
}

function saveRecipes(recipes) {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

export default function RecipeApp({ onLogout }) {
  const [recipes, setRecipes] = useState(loadRecipes);
  const [variant, setVariant] = useState("grid");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    saveRecipes(recipes);
  }, [recipes]);

  const handleCreate = (formData) => {
    const newRecipe = { ...formData, id: Date.now() };
    setRecipes((prev) => [newRecipe, ...prev]);
    setShowForm(false);
  };

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
  };

  const handleUpdate = (formData) => {
    setRecipes((prev) =>
      prev.map((r) => (r.id === editingRecipe.id ? { ...formData, id: editingRecipe.id } : r))
    );
    setEditingRecipe(null);
  };

  const handleDelete = (id) => {
    if (confirm("¿Estás seguro de que quieres borrar esta receta?")) {
      setRecipes((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const filtered = recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-bg">
      <header className="app-header">
        <div className="app-header-left">
          <span className="app-logo">🍽️</span>
          <h1 className="app-title">RecetApp</h1>
        </div>
        <div className="app-header-right">
          <input
            className="app-search"
            placeholder="Buscar recetas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn-new" onClick={() => setShowForm(true)}>+ Nueva receta</button>
          <button className="btn-logout" onClick={onLogout}>Salir</button>
        </div>
      </header>

      <div className="variant-bar">
        <span className="variant-label">Vista:</span>
        {VARIANTS.map((v) => (
          <button
            key={v}
            className={`variant-btn ${variant === v ? "variant-active" : ""}`}
            onClick={() => setVariant(v)}
          >
            {VARIANT_LABELS[v]}
          </button>
        ))}
        <span className="recipe-count">{filtered.length} receta{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      <main className={`app-main layout-${variant}`}>
        {filtered.length === 0 ? (
          <div className="app-empty">
            <span>🍳</span>
            <p>No se encontraron recetas.</p>
            {search && <button onClick={() => setSearch("")}>Limpiar búsqueda</button>}
          </div>
        ) : (
          filtered.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              variant={variant}
              onSelect={setSelectedRecipe}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </main>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}

      {showForm && (
        <RecipeForm onSave={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {editingRecipe && (
        <RecipeForm
          initial={editingRecipe}
          onSave={handleUpdate}
          onCancel={() => setEditingRecipe(null)}
        />
      )}
    </div>
  );
}