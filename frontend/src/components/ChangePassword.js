import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function ChangePassword({ setToken }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword.length < 8) {
      return setError("كلمة السر يجب أن تكون 8 أحرف على الأقل");
    }

    if (newPassword !== confirmPassword) {
      return setError("كلمتا السر غير متطابقتين");
    }

    try {
      await axios.put(
        "http://10.11.1.104:5000/api/users/change-password",
        { userId, newPassword }
      );

      setSuccess("تم تغيير كلمة السر بنجاح، الرجاء تسجيل الدخول من جديد");

      setTimeout(() => {
        //  Logout 
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("name");
        localStorage.removeItem("userId");
        localStorage.removeItem("mustChangePassword");

        setToken(null); 
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(err.response?.data?.error || "حدث خطأ");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>تغيير كلمة السر</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="كلمة السر الجديدة"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="تأكيد كلمة السر"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button className="login-btn">حفظ كلمة السر</button>

          {error && <p className="error">{error}</p>}
          {success && <p style={{ color: "green" }}>{success}</p>}
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;