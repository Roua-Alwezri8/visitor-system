const pool = require("../db");

// جلب كل الزوار
exports.getVisitors = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM visitors ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// إضافة زائر
exports.addVisitor = async (req, res) => {
  try {
    const { name, card_number, department, purpose, employee } = req.body;

    const result = await pool.query(
      `INSERT INTO visitors 
       (name, card_number, department, purpose, employee, attended) 
       VALUES ($1,$2,$3,$4,$5,false)
       RETURNING *`,
      [name, card_number, department, purpose, employee]
    );

    res.status(201).json({
      success: true,
      message: "تمت إضافة الزائر بنجاح",
      visitor: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "خطأ في إضافة الزائر" });
  }
};
// حذف زائر
exports.deleteVisitor = async (req, res) => {
  try {
    await pool.query("DELETE FROM visitors WHERE id = $1", [req.params.id]);
    res.json({ message: "Visitor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// تحديث زائر
exports.updateVisitor = async (req, res) => {
  const { name, card_number, department, purpose, employee } = req.body;
  try {
    await pool.query(
      `UPDATE visitors 
       SET name=$1, card_number=$2, department=$3, purpose=$4, employee=$5
       WHERE id=$6`,
      [name, card_number, department, purpose, employee, req.params.id]
    );
    res.json({ message: "Visitor updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  update attendance (server-side)
exports.updateAttendance = async (req, res) => {
  const { attended } = req.body;
  try {
    await pool.query(
      "UPDATE visitors SET attended = $1 WHERE id = $2",
      [attended, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error("DB ERROR (updateAttendance):", err);
    res.status(500).json({ error: err.message });
  }
};