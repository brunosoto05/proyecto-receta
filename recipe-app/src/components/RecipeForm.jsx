import { useState } from "react";
import "./RecipeForm.css";

const EMPTY_RECIPE = {
  title: "",
  description: "",
  category: "",
  time: "",
  difficulty: "Fácil",
  image: "🍽️",
  ingredients: [{ name: "", amount: "" }],
  steps: [""],
  comments: "",
};

const EMOJIS = ["🍝","🥑","🍗","🍕","🌮","🍜","🥗","🍲","🥩","🍣","🍛","🥘","🫕","🍱","🥞"];

export default function RecipeForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY_RECIPE);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const setIngredient = (i, field, value) => {
    const updated = form.ingredients.map((ing, idx) =>
      idx === i ? { ...ing, [field]: value } : ing
    );
    set("ingredients", updated);
  };
  const addIngredient = () => set("ingredients", [...form.ingredients, { name: "", amount: "" }]);
  const removeIngredient = (i) => set("ingredients", form.ingredients.filter((_, idx) => idx !== i));

  const setStep = (i, value) => {
    const updated = form.steps.map((s, idx) => (idx === i ? value : s));
    set("steps", updated);
  };
  const addStep = () => set("steps", [...form.steps, ""]);
  const removeStep = (i) => set("steps", form.steps.filter((_, idx) => idx !== i));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("El título es requerido.");
    onSave(form);
  };

  return (
    <div className="form-overlay" onClick={onCancel}>
      <div className="form-card" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h2 className="form-title">{initial ? "Editar Receta" : "Nueva Receta"}</h2>
          <button className="form-close" onClick={onCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="form-body">
          <div className="form-group">
            <label>Ícono</label>
            <div className="emoji-picker">
              {EMOJIS.map((em) => (
                <button
                  type="button"
                  key={em}
                  className={`emoji-btn ${form.image === em ? "emoji-selected" : ""}`}
                  onClick={() => set("image", em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Título *</label>
              <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Nombre de la receta" />
            </div>
            <div className="form-group">
              <label>Categoría</label>
              <input value={form.category} onChange={(e) => set("category", e.target.value)} placeholder="Italiana, Mexicana..." />
            </div>
          </div>

          <div className="form-group">
            <label>Descripción corta</label>
            <input value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Breve descripción del plato" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tiempo</label>
              <input value={form.time} onChange={(e) => set("time", e.target.value)} placeholder="30 min" />
            </div>
            <div className="form-group">
              <label>Dificultad</label>
              <select value={form.difficulty} onChange={(e) => set("difficulty", e.target.value)}>
                <option>Fácil</option>
                <option>Media</option>
                <option>Difícil</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Ingredientes</label>
            {form.ingredients.map((ing, i) => (
              <div key={i} className="ingredient-row">
                <input
                  placeholder="Ingrediente"
                  value={ing.name}
                  onChange={(e) => setIngredient(i, "name", e.target.value)}
                />
                <input
                  placeholder="Cantidad"
                  value={ing.amount}
                  onChange={(e) => setIngredient(i, "amount", e.target.value)}
                  className="amount-input"
                />
                {form.ingredients.length > 1 && (
                  <button type="button" className="remove-btn" onClick={() => removeIngredient(i)}>✕</button>
                )}
              </div>
            ))}
            <button type="button" className="add-btn" onClick={addIngredient}>+ Agregar ingrediente</button>
          </div>

          <div className="form-group">
            <label>Pasos</label>
            {form.steps.map((step, i) => (
              <div key={i} className="step-row">
                <span className="step-number">{i + 1}</span>
                <textarea
                  placeholder={`Paso ${i + 1}`}
                  value={step}
                  onChange={(e) => setStep(i, e.target.value)}
                  rows={2}
                />
                {form.steps.length > 1 && (
                  <button type="button" className="remove-btn" onClick={() => removeStep(i)}>✕</button>
                )}
              </div>
            ))}
            <button type="button" className="add-btn" onClick={addStep}>+ Agregar paso</button>
          </div>

          <div className="form-group">
            <label>Comentarios extras</label>
            <textarea
              value={form.comments}
              onChange={(e) => set("comments", e.target.value)}
              placeholder="Consejos, variaciones, notas..."
              rows={3}
            />
          </div>

          <div className="form-footer">
            <button type="button" className="btn-cancel" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="btn-save">
              {initial ? "Guardar cambios" : "Crear receta"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}