import { useEffect, useState } from "react";
import api from "../api";
import Layout from "./Layout";  
import "./AfterHours.css";

function AfterHoursAdmin() {
  const [rows, setRows] = useState([]);

  const load = async () => {
    const res = await api.get("/after-hours/security/pending");
    setRows(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id, status) => {
    await api.patch("/after-hours/" + id + "/status", { status });
    load();
  };

  return (
    <Layout showLogout={false}>


      <h2>طلبات بعد الدوام (الأمن والسلامة)</h2>

      <table className="visitors-table">
        <thead>
          <tr>
            <th>الموظف</th>
            <th>الإدارة</th>
            <th>الساعات</th>
            <th>جهاز</th>
            <th>الحالة</th>
            <th>الإجراء</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.employee_name}</td>
              <td>{r.department}</td>
              <td>{r.hours}</td>
              <td>{r.has_device ? "نعم" : "لا"}</td>
              <td>{r.status}</td>
              <td>
                {r.status === "pending" && (
                  <>
                    <button onClick={() => setStatus(r.id, "approved")}>
                      ✅ موافقة
                    </button>
                    <button onClick={() => setStatus(r.id, "rejected")}>
                      ❌ رفض
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </Layout>
  );
}

export default AfterHoursAdmin;