const express = require("express");
const router = express.Router();
const visitorsController = require("../controllers/visitorsController");

const { verifyToken } = require("../middleware/auth");
const requireRole = require("../middleware/role");

// إضافة زائر
router.post("/add",
  verifyToken,
  requireRole("user", "reception", "admin"),
  visitorsController.addVisitor
);

// عرض
router.get("/",
  verifyToken,
  requireRole("user", "reception", "security", "admin"),
  visitorsController.getVisitors
);

// حذف
router.delete("/:id",
  verifyToken,
  requireRole("admin"),
  visitorsController.deleteVisitor
);

// تعديل
router.put("/:id",
  verifyToken,
  requireRole("admin"),
  visitorsController.updateVisitor
);

// حضور
router.put("/:id/attendance",
  verifyToken,
  requireRole("security","reception", "admin"),
  visitorsController.updateAttendance
);

// إحصائيات
router.get("/total", verifyToken, requireRole("admin"), async (req, res) => {
  const result = await req.db.query("SELECT COUNT(*) FROM visitors");
  res.json({ count: result.rows[0].count });
});

router.get("/present", verifyToken, requireRole("admin"), async (req, res) => {
  const result = await req.db.query(
    "SELECT COUNT(*) FROM visitors WHERE attended = true"
  );
  res.json({ count: result.rows[0].count });
});

router.get("/absent", verifyToken, requireRole("admin"), async (req, res) => {
  const result = await req.db.query(
    "SELECT COUNT(*) FROM visitors WHERE attended = false"
  );
  res.json({ count: result.rows[0].count });
});

module.exports = router;