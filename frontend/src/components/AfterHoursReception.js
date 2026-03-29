import { useEffect, useState } from "react";
import api from "../api";
import Layout from "./Layout";
import "./AfterHours.css";
import "./afterHoursPrint.css";

function AfterHoursReception() {
  const [rows, setRows] = useState([]);

  const load = async () => {
    const res = await api.get("/after-hours/reception");
    setRows(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
     
      <div className="print-bar">
        <button className="print-btn" onClick={handlePrint}>
          🖨️ طباعة القائمة
        </button>
      </div>

      {/* منطقة الطباعة */}
      <div className="table-wrapper print-area">

        <h2 className="print-title">
          الموظفين بعد الدوام
        </h2>

        <table className="visitors-table">
          <thead>
            <tr>
              <th>الموظف</th>
              <th>الإدارة</th>
              <th>الساعات</th>
              <th>جهاز</th>
              <th>تاريخ الموافقة</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.employee_name}</td>
                <td>{r.department}</td>
                <td>{r.hours}</td>
                <td>{r.has_device ? "نعم" : "لا"}</td>
                <td>
                  {r.approval_date
                    ? new Date(r.approval_date).toLocaleString("ar-LY")
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </Layout>
  );
}

export default AfterHoursReception;