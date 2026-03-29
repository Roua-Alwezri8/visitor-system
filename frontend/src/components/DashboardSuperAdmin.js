import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function DashboardSuperAdmin() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>لوحة مسؤول النظام </h1>
        <p>إدارة المستخدمين والصلاحيات في النظام</p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card" onClick={() => navigate("/users")}>
          <div className="card-icon">👤</div>
          <h3>إدارة المستخدمين</h3>
          <p>إنشاء وتعديل حسابات المستخدمين</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardSuperAdmin;