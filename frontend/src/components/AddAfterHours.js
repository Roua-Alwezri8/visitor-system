import { useState } from "react";
import api from "../api";
import Layout from "./Layout";
import "./AddAfterHours.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

 function AfterHoursForm() {
  const [form, setForm] = useState({
    employee_name: "",
    department: "",
    hours: 1,
    has_device: false,
    device_details: "",
    reason: "",
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
 try {
  const res = await api.post("/after-hours", form);

  toast.success(res.data.message || "✔ تم إرسال الطلب بنجاح", {
    autoClose: 2000,
  });

  setForm({
    employee_name: "",
    department: "",
    hours: 1,
    has_device: false,
    device_details: "",
    reason: "",
  });

} catch (err) {
  toast.error(
    err.response?.data?.error || "❌ صار خطأ أثناء الإرسال",
    { autoClose: 3000 }
  );
}
  };

  return (
    <div className="list-page">
      <div className="card">
        <h3 className="page-title">طلب بقاء موظف بعد الدوام</h3>

        <form onSubmit={submit}>
          <label>اسم الموظف</label>
          <input
            name="employee_name"
            value={form.employee_name}
            onChange={onChange}
            required
          />

          <label>الإدارة / القسم</label>
          <input
            name="department"
            value={form.department}
            onChange={onChange}
            required
          />

          <label>عدد الساعات</label>
          <input
            type="number"
            min="1"
            name="hours"
            value={form.hours}
            onChange={onChange}
            required
          />

          <div className="checkbox-row">
            <input
              type="checkbox"
              name="has_device"
              checked={form.has_device}
              onChange={onChange}
            />
            <span>هل معه جهاز؟</span>
          </div>

          <label>سبب البقاء بعد الدوام</label>
          <input
            name="reason"
            value={form.reason}
            onChange={onChange}
            required
          />

          {form.has_device && (
            <>
              <label>تفاصيل الجهاز (اختياري)</label>
              <input
                name="device_details"
                value={form.device_details}
                onChange={onChange}
              />
            </>
          )}

          <button className="primary-btn" type="submit">
            إرسال الطلب
          </button>
        </form>
      </div>
    </div>
  );
}

 export default AfterHoursForm;