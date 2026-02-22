import "./RecipeCard.css";

function GridCard({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div className="card card-grid" onClick={() => onSelect(recipe)}>
      <div className="card-grid-emoji">{recipe.image}</div>
      <div className="card-grid-body">
        <span className="card-category">{recipe.category}</span>
        <h3 className="card-title card-title-crop">{recipe.title}</h3>
        <p className="card-desc card-desc-crop">{recipe.description}</p>
        <div className="card-meta">
          <span>⏱ {recipe.time}</span>
          <span>⚡ {recipe.difficulty}</span>
        </div>
      </div>
      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button className="btn-edit" onClick={() => onEdit(recipe)}>Editar</button>
        <button className="btn-delete" onClick={() => onDelete(recipe.id)}>Borrar</button>
      </div>
    </div>
  );
}

function ListCard({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div className="card card-list" onClick={() => onSelect(recipe)}>
      <div className="card-list-emoji">{recipe.image}</div>
      <div className="card-list-body">
        <div className="card-list-top">
          <h3 className="card-title card-title-crop">{recipe.title}</h3>
          <span className="card-category">{recipe.category}</span>
        </div>
        <p className="card-desc card-desc-crop">{recipe.description}</p>
        <div className="card-meta">
          <span>⏱ {recipe.time}</span>
          <span>⚡ {recipe.difficulty}</span>
          <span>🥘 {recipe.ingredients.length} ingredientes</span>
        </div>
      </div>
      <div className="card-actions card-actions-col" onClick={(e) => e.stopPropagation()}>
        <button className="btn-edit" onClick={() => onEdit(recipe)}>Editar</button>
        <button className="btn-delete" onClick={() => onDelete(recipe.id)}>Borrar</button>
      </div>
    </div>
  );
}

function MinimalCard({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div className="card card-minimal" onClick={() => onSelect(recipe)}>
      <span className="card-minimal-emoji">{recipe.image}</span>
      <span className="card-title card-title-crop card-minimal-title">{recipe.title}</span>
      <div className="card-actions card-actions-inline" onClick={(e) => e.stopPropagation()}>
        <button className="btn-edit" onClick={() => onEdit(recipe)}>✏️</button>
        <button className="btn-delete" onClick={() => onDelete(recipe.id)}>🗑️</button>
      </div>
    </div>
  );
}

function DetailedCard({ recipe, onSelect, onEdit, onDelete }) {
  return (
    <div className="card card-detailed" onClick={() => onSelect(recipe)}>
      <div className="card-detailed-header">
        <span className="card-detailed-emoji">{recipe.image}</span>
        <div>
          <span className="card-category">{recipe.category}</span>
          <h3 className="card-title card-title-crop">{recipe.title}</h3>
        </div>
      </div>
      <p className="card-desc card-desc-crop">{recipe.description}</p>
      <div className="card-detailed-ingredients">
        <strong>Ingredientes:</strong>
        <ul>
          {recipe.ingredients.slice(0, 3).map((ing, i) => (
            <li key={i} className="card-ingredient-crop">
              {ing.amount} — {ing.name}
            </li>
          ))}
          {recipe.ingredients.length > 3 && (
            <li className="card-more">+{recipe.ingredients.length - 3} más...</li>
          )}
        </ul>
      </div>
      <div className="card-meta">
        <span>⏱ {recipe.time}</span>
        <span>⚡ {recipe.difficulty}</span>
      </div>
      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button className="btn-edit" onClick={() => onEdit(recipe)}>Editar</button>
        <button className="btn-delete" onClick={() => onDelete(recipe.id)}>Borrar</button>
      </div>
    </div>
  );
}

// ─── COMPONENTE PRINCIPAL (adaptable) ────────────────────────────
export default function RecipeCard({ recipe, variant = "grid", onSelect, onEdit, onDelete }) {
  const props = { recipe, onSelect, onEdit, onDelete };

  switch (variant) {
    case "list":     return <ListCard {...props} />;
    case "minimal":  return <MinimalCard {...props} />;
    case "detailed": return <DetailedCard {...props} />;
    default:         return <GridCard {...props} />;
  }
}