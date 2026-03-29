const pool = require("../db");
//  إنشاء طلب دوام بعد الوقت
exports.createRequest = async (req, res) => {
  try {
    const {
      employee_name,
      department,
      hours,
      has_device,
      device_details,
      reason = null
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO after_hours_requests
      (employee_name, department, hours, has_device, device_details, reason, status, stage)
      VALUES ($1,$2,$3,$4,$5,$6,'pending','security')
      RETURNING *
      `,
      [
        employee_name,
        department,
        hours,
        has_device,
        device_details,
        reason
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("DB ERROR (createRequest):", err);
    res.status(500).json({ error: err.message });
  }
};



//  طلبات الأمن المعلقة
exports.getPendingSecurity = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *,
             approval_date AS "approvalDate"
      FROM after_hours_requests
      WHERE stage = 'security'
        AND status = 'pending'
      ORDER BY id DESC
      `
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



//  تحديث الحالة (موافقة / رفض)
exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  try {
    let stage = null;
    let approvalDate = null;

    if (status === "approved") {
      stage = "reception";
      approvalDate = new Date();
    }

    if (status === "rejected") {
      stage = "closed";
      approvalDate = null;
    }

    await pool.query(
      `
      UPDATE after_hours_requests
      SET status = $1,
          stage = $2,
          approval_date = $3
      WHERE id = $4
      `,
      [status, stage, approvalDate, id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("DB ERROR (updateStatus):", err);
    res.status(500).json({ error: err.message });
  }
};



//  طلبات الاستقبال (الموافق عليها)
exports.getReception = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *,
             approval_date AS "approvalDate"
      FROM after_hours_requests
      WHERE stage = 'reception'
        AND status = 'approved'
      ORDER BY approval_date DESC
      `
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};