import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../assets/cbl-logo.png";
import "./Login.css";

function Login({ setToken, setRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://10.11.1.104:5000/api/auth/login",
        { username, password }
      );

     const { token, role, name, id, mustChangePassword } = res.data;

// تخزين كل القيم المهمة
localStorage.setItem("token", token);
localStorage.setItem("role", role);
localStorage.setItem("name", name);
localStorage.setItem("userId", id);
localStorage.setItem(
  "mustChangePassword",
  mustChangePassword ? "true" : "false"
);

setToken(token);
setRole(role);

if (mustChangePassword) {
  navigate("/change-password");
} else {
  navigate("/dashboard");
}
    } catch (err) {
      setError(err.response?.data?.error || "بيانات الدخول غير صحيحة");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <img src={logo} alt="CBL" className="login-logo" />
        <h2>تسجيل الدخول</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="رقم الموظف"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "إخفاء" : "إظهار"}
            </span>
          </div>

          <button className="login-btn">تسجيل الدخول</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;