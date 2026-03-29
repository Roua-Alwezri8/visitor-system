import { useEffect, useState } from "react";
import api from "../api";
import Layout from "./Layout";
import "./AfterHours.css";

function VisitorsListAdmin() {
  const [visitors, setVisitors] = useState([]);

  const loadVisitors = async () => {
    const res = await api.get("/visitors");
    setVisitors(res.data);
  };

  useEffect(() => {
    loadVisitors();
  }, []);

  return (
    <Layout>
      <h2>قائمة الزوار (الأمن والسلامة)</h2>

      <table className="visitors-table">
        <thead>
          <tr>
            <th>الاسم</th>
            <th>الإدارة</th>
            <th>السبب</th>
            <th>الحالة</th>
          </tr>
        </thead>
        <tbody>
          {visitors.map((v) => (
            <tr key={v.id}>
              <td>{v.name}</td>
              <td>{v.department}</td>
              <td>{v.purpose}</td>
              <td>
                {v.attended ? (
                  <span className="attended-badge">✔ حضر</span>
                ) : (
                  <span className="pending-badge">⏳ لم يحضر بعد</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default VisitorsListAdmin;