import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const messages = [
    "🟢 النظام يعمل بشكل طبيعي",
    "🧾 نظام تسجيل الزوار جاهز",
    "⏰ نظام طلبات بعد الدوام متاح",
    "🔒 جميع الخدمات تعمل بأمان",
    "📡 النظام متصل بالخادم"
  ];

  const [alert, setAlert] = useState(messages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAlert(messages[Math.floor(Math.random() * messages.length)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>مرحباً بك 👋</h1>
        <p>من هنا يمكنك إدارة الزوار وطلبات البقاء بعد الدوام بكل سهولة</p>
      </div>

      {/*  الإشعار الديناميكي */}
      <div className="system-alert success">
        {alert}
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card" onClick={() => navigate("/add-visitor")}>
          <div className="card-icon">➕</div>
          <h3>إضافة زائر</h3>
          <p>تسجيل زائر جديد داخل المبنى</p>
        </div>

        <div
          className="dashboard-card secondary"
          onClick={() => navigate("/after-hours/new")}
        >
          <div className="card-icon">⏰</div>
          <h3>طلب بعد الدوام</h3>
          <p>تقديم طلب بقاء موظف بعد وقت الدوام</p>
        </div>
      </div>

      <div className="note-box">
        <strong>📌 ملاحظة</strong>
        <p>
          في حال واجهتك أي مشكلة أثناء إدخال البيانات أو إرسال الطلبات،
          يرجى التواصل مع مسؤول النظام.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;