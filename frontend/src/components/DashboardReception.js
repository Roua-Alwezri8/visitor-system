import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function DashboardReception() {
  const navigate = useNavigate();

  const messages = [
    "🧾 نظام الاستقبال نشط",
    "👥 في انتظار تسجيل الزوار",
    "⏱ يرجى متابعة الحضور",
    "🟢 النظام يعمل بشكل طبيعي",
    "📡 الاتصال بالخادم مستقر"
  ];

  const [alert, setAlert] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAlert(messages[Math.floor(Math.random() * messages.length)]);
    }, 4000);

    return () => clearInterval(interval);
  }, [messages]);

  return (
    <div className="dashboard">
      <div className="dashboard-content">
          <div className="dashboard-header">
        <h1>مرحباً بك 👋</h1>
        <p>من هنا يمكنك متابعة الزوار وتأكيد الحضور</p>
      </div>

        <div className="system-alert success">{alert}</div>

        <div className="dashboard-cards">
          <div className="dashboard-card" onClick={() => navigate("/visitors")}>
            <div className="card-icon">👥</div>
            <h3>قائمة الزوار</h3>
            <p>عرض وتأكيد حضور الزوار</p>
          </div>

          <div
            className="dashboard-card secondary"
            onClick={() => navigate("/after-hours/reception")}
          >
            <div className="card-icon">🕒</div>
            <h3>الموظفون بعد الدوام</h3>
            <p>عرض الموظفين المصرح لهم بالبقاء</p>
          </div>
        </div>

        <div className="note-box">
          <strong>ملاحظة</strong>
          <p>
            في حال وجود أي مشكلة في النظام يرجى التواصل مع مسؤول النظام.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DashboardReception;