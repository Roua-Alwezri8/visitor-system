require("dotenv").config();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await db.query(
      "SELECT * FROM users WHERE employee_number = $1",
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = result.rows[0];

    //  مستخدم غير مفعّل
    if (!user.is_active) {
      return res.status(403).json({ error: "User disabled" });
    }

    //  حساب مقفول
    if (user.is_locked) {
      return res.status(403).json({
        error: "Account locked, contact admin",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    //  كلمة مرور غلط
    if (!isMatch) {
      const attempts = (user.login_attempts || 0) + 1;

      if (attempts >= 3) {
        await db.query(
          "UPDATE users SET login_attempts = $1, is_locked = true WHERE id = $2",
          [attempts, user.id]
        );

        return res.status(403).json({
          error: "Account locked after 3 failed attempts",
        });
      }

      await db.query(
        "UPDATE users SET login_attempts = $1 WHERE id = $2",
        [attempts, user.id]
      );

      return res.status(400).json({
        error: "Incorrect password",
      });
    }

    //  دخول صحيح → تصفير العداد
    await db.query(
      "UPDATE users SET login_attempts = 0 WHERE id = $1",
      [user.id]
    );

   const token = jwt.sign(
  { id: user.id, role: user.role.toLowerCase() },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

    res.json({
      token,
      role: user.role,
      name: user.name,
      id: user.id,
      mustChangePassword: user.must_change_password
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};