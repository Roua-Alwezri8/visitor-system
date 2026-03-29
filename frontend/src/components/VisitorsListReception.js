import { useEffect, useState } from "react";
import api from "../api";
import Layout from "./Layout";
import "./AfterHours.css";

function VisitorsListReception() {
  const [visitors, setVisitors] = useState([]);

  const loadVisitors = async () => {
    const res = await api.get("/visitors");
    setVisitors(res.data);
  };

  useEffect(() => {
    loadVisitors();
  }, []);

  const confirmAttendance = async (id) => {
    await api.put("/visitors/" + id + "/attendance", { attended: true });
    loadVisitors();
  };

  return (
    <Layout>
      <h2>قائمة الزوار</h2>

      <table className="visitors-table">
        <thead>
          <tr>
            <th>الاسم</th>
            <th>الإدارة</th>
            <th>السبب</th>
            <th>الحضور</th>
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
                  <span className="attended-badge">✔ تم الحضور</span>
                ) : (
                  <button
                    className="confirm-btn"
                    onClick={() => confirmAttendance(v.id)}
                  >
                    تأكيد حضور
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
}

export default VisitorsListReception;