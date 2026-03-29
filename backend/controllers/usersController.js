const db = require("../db");
const bcrypt = require("bcryptjs");

// ================= USERS =================

//  Get all users
exports.getUsers = async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, name, role, is_locked FROM users ORDER BY id"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Add new user (SUPERADMIN)
exports.addUser = async (req, res) => {
  try {
    const { name, employee_number, role } = req.body;

    if (!name || !employee_number || !role) {
      return res.status(400).json({ error: "البيانات غير مكتملة" });
    }

    const hashedPassword = await bcrypt.hash("Cbl@123456", 10);

    //  التعديل هنا فقط (إضافة is_active)
    await db.query(
      `
      INSERT INTO users
      (name, employee_number, role, password, must_change_password, is_locked, login_attempts, is_active)
      VALUES ($1, $2, $3, $4, true, false, 0, true)
      `,
      [name, employee_number, role, hashedPassword]
    );

    res.json({ message: "تمت إضافة المستخدم بنجاح" });
  } catch (err) {
    console.error("ADD USER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

//  Reset password (admin)
exports.resetPassword = async (req, res) => {
  const { id } = req.params;

  try {
    const hashed = await bcrypt.hash("Cbl@123456", 10);

    await db.query(
      `
      UPDATE users
      SET password = $1,
          must_change_password = true,
          is_locked = false,
          login_attempts = 0
      WHERE id = $2
      `,
      [hashed, id]
    );

    res.json({ message: "Password reset and account unlocked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Lock / Unlock user
exports.toggleLock = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query(
      "UPDATE users SET is_locked = NOT is_locked WHERE id = $1",
      [id]
    );

    res.json({ message: "User status updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};