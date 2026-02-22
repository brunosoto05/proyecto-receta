import "./RecipeModal.css";

export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <span className="modal-emoji">{recipe.image}</span>
          <div>
            <span className="modal-category">{recipe.category}</span>
            <h2 className="modal-title">{recipe.title}</h2>
            <p className="modal-desc">{recipe.description}</p>
            <div className="modal-meta">
              <span>⏱ {recipe.time}</span>
              <span>⚡ {recipe.difficulty}</span>
              <span>🥘 {recipe.ingredients.length} ingredientes</span>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <section className="modal-section">
            <h3 className="modal-section-title">🧂 Ingredientes</h3>
            <table className="modal-ingredients-table">
              <thead>
                <tr>
                  <th>Ingrediente</th>
                  <th>Cantidad</th>
                </tr>
              </thead>
              <tbody>
                {recipe.ingredients.map((ing, i) => (
                  <tr key={i}>
                    <td>{ing.name}</td>
                    <td>{ing.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="modal-section">
            <h3 className="modal-section-title">📋 Pasos a seguir</h3>
            <ol className="modal-steps">
              {recipe.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>

          {recipe.comments && (
            <section className="modal-section modal-comments">
              <h3 className="modal-section-title">💬 Comentarios extras</h3>
              <p>{recipe.comments}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}