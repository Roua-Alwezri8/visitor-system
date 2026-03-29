import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function DashboardAdmin() {
  const navigate = useNavigate();

  const messages = [
    "🛡️ نظام الأمن والسلامة نشط",
    "👥 متابعة الزوار جارية",
    "⏰ مراقبة طلبات بعد الدوام",
    "🔒 النظام يعمل بأمان",
    "📡 الاتصال بالخادم مستقر"
  ];

  const [alert, setAlert] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.floor(Math.random() * messages.length);
      setAlert(messages[random]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>لوحة تحكم الأمن والسلامة 🛡️</h1>
        <p>إدارة طلبات بعد الدوام ومتابعة الزوار داخل المصرف</p>
      </div>

      <div className="system-alert success">{alert}</div>

      <div className="dashboard-cards">
        <div
          className="dashboard-card"
          onClick={() => navigate("/after-hours/admin")}
        >
          <div className="card-icon">⏰</div>
          <h3>طلبات بعد الدوام</h3>
          <p>عرض ومراجعة طلبات البقاء بعد الدوام</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/visitors")}
        >
          <div className="card-icon">👥</div>
          <h3>قائمة الزوار</h3>
          <p>عرض حالة جميع الزوار داخل المبنى</p>
        </div>

        <div
          className="dashboard-card secondary"
          onClick={() => navigate("/users")}
        >
          <div className="card-icon">👤</div>
          <h3>إدارة المستخدمين</h3>
          <p>إضافة وتعديل صلاحيات المستخدمين</p>
        </div>
      </div>

      <div className="note-box">
        <strong>📌 ملاحظة</strong>
        <p>
          في حال واجهتك أي مشكلة في النظام
          يرجى التواصل مع مسؤول النظام.
        </p>
      </div>
    </div>
  );
}

export default DashboardAdmin;