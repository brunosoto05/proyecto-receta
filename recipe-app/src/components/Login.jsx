import { useState } from "react";
import "./Login.css";

const CREDENTIALS = { username: "admin", password: "recetas123" };

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === CREDENTIALS.username && password === CREDENTIALS.password) {
      onLogin();
    } else {
      setError("Credenciales incorrectas. Intenta de nuevo.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-decor login-decor-1" />
      <div className="login-decor login-decor-2" />
      <div className={`login-card ${shake ? "shake" : ""}`}>
        <div className="login-icon">🍽️</div>
        <h1 className="login-title">RecetApp</h1>
        <p className="login-subtitle">Accede a tu colección de recetas</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label>Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
            />
          </div>
          <div className="login-field">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="login-btn">Entrar</button>
        </form>
        <p className="login-hint">usuario: <strong>admin</strong> · contraseña: <strong>recetas123</strong></p>
      </div>
    </div>
  );
}