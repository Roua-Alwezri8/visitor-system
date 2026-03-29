const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");

// ================= USERS =================

//  Get all users
router.get("/", async (req, res) => {
  try {
    const result = await db.query(
      `
      SELECT id, name, employee_number, role, is_locked
      FROM users
      ORDER BY id
      `
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Add new user (SUPERADMIN)
router.post("/add", async (req, res) => {
  try {
    const { name, employee_number, role } = req.body;

    //  تحقق من البيانات
    if (!name || !employee_number || !role) {
      return res.status(400).json({ error: "البيانات غير مكتملة" });
    }

    const hashedPassword = await bcrypt.hash("Cbl@123456", 10);

    await db.query(
      `
      INSERT INTO users
      (name, employee_number, role, password, must_change_password, is_locked, login_attempts)
      VALUES ($1, $2, $3, $4, true, false, 0)
      `,
      [name, employee_number, role, hashedPassword]
    );

    res.json({ message: "تمت إضافة المستخدم بنجاح" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Reset password + فك القفل + تصفير المحاولات
router.put("/:id/reset-password", async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash("Cbl@123456", 10);

    await db.query(
      `
      UPDATE users
      SET password = $1,
          must_change_password = true,
          is_locked = false,
          login_attempts = 0
      WHERE id = $2
      `,
      [hashedPassword, req.params.id]
    );

    res.json({ message: "تمت إعادة تعيين كلمة المرور وفك القفل" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Lock / Unlock user
router.put("/:id/toggle-lock", async (req, res) => {
  try {
    await db.query(
      `
      UPDATE users
      SET is_locked = NOT is_locked
      WHERE id = $1
      `,
      [req.params.id]
    );

    res.json({ message: "تم تحديث حالة المستخدم" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Change password (أول دخول للمستخدم)
router.put("/change-password", async (req, res) => {
  try {
    const { userId, newPassword } = req.body;

    //  تحقق من كلمة السر
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({
        error: "كلمة السر يجب أن تكون 8 أحرف على الأقل",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await db.query(
      `
      UPDATE users
      SET password = $1,
          must_change_password = false,
          login_attempts = 0
      WHERE id = $2
      `,
      [hashedPassword, userId]
    );

    res.json({ message: "تم تغيير كلمة السر بنجاح" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;