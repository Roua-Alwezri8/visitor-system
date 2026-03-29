import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header({ showLogout }) {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("mustChangePassword");

    // مهم: نعمل reload باش يتصفر useState في App
    window.location.replace("/");
  };

  return (
    <div className="header">
      <div className="header-title">نظام إدارة الزوار</div>

      {showLogout && (
        <button className="logout-btn" onClick={logout}>
          تسجيل الخروج
        </button>
      )}
    </div>
  );
}