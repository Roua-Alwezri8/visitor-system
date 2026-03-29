import { useEffect, useState } from "react";
import api from "../api";
import Layout from "./Layout";
import "./Dashboard.css";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    employee_number: "",
    role: "user",
  });

  const role = localStorage.getItem("role"); // الدور الحالي

  // تحميل المستخدمين
  const loadUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  // إضافة مستخدم جديد (superadmin فقط)
  const addUser = async () => {
    if (!form.name || !form.employee_number) {
      alert("الرجاء إدخال جميع البيانات");
      return;
    }

    await api.post("/users/add", form);
    alert("تمت إضافة المستخدم (كلمة المرور: Cbl@123456)");
    setForm({ name: "", employee_number: "", role: "user" });
    loadUsers();
  };

  // إعادة تعيين كلمة المرور
  const resetPassword = async (id) => {
    await api.put("/users/" + id + "/reset-password");
    alert("تمت إعادة تعيين كلمة المرور إلى Cbl@123456");
    loadUsers();
  };

  // قفل / فتح المستخدم
  const toggleLock = async (id) => {
    await api.put("/users/" + id + "/toggle-lock");
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <Layout>
      <div className="dashboard">
        <div className="dashboard-content">
          <h1 className="dashboard-title">إدارة المستخدمين</h1>

          {/*  إضافة مستخدم – superadmin فقط */}
          {role === "superadmin" && (
            <div className="card" style={{ marginBottom: "20px" }}>
              <h3>إضافة مستخدم جديد</h3>

              <input
                type="text"
                placeholder="اسم المستخدم"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="الرقم الوظيفي"
                value={form.employee_number}
                onChange={(e) =>
                  setForm({ ...form, employee_number: e.target.value })
                }
              />

              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              >
                <option value="user">موظف</option>
                <option value="reception">استقبال</option>
                <option value="admin">أمن وسلامة</option>
              </select>

              <button className="btn btn-primary" onClick={addUser}>
                إضافة المستخدم
              </button>
            </div>
          )}

          {/* جدول المستخدمين */}
          <table className="table">
            <thead>
             <tr>
          <th>الاسم</th>
          <th>الرقم الوظيفي</th>
          <th>الدور</th>
          <th>الحالة</th>
          <th>إجراءات</th>
             </tr>
          </thead>

            <tbody>
  {users.map((u) => (
    <tr key={u.id}>
      <td>{u.name}</td>

      <td>{u.employee_number}</td>

      <td>{u.role}</td>

      <td>{u.is_locked ? "مقفل" : "نشط"}</td>

      <td>
                    {/* فقط superadmin */}
                    {role === "superadmin" ? (
                      <>
                        <button
                          className="btn btn-secondary"
                          onClick={() => resetPassword(u.id)}
                        >
                          Reset Password
                        </button>

                        <button
                          className="btn btn-primary"
                          onClick={() => toggleLock(u.id)}
                        >
                          {u.is_locked ? "فتح" : "قفل"}
                        </button>
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </Layout>
  );
}

export default UsersList;