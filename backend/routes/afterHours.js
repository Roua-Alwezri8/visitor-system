const express = require("express");
const router = express.Router();

const {
  createRequest,
  getPendingSecurity,
  updateStatus,
  getReception
} = require("../controllers/afterHoursController");

const { verifyToken } = require("../middleware/auth");
const requireRole = require("../middleware/role");

// الموظف ينشئ طلب
router.post("/", verifyToken, requireRole("user", "employee"), createRequest);

// الأمن + Admin يشوف الطلبات
router.get(
  "/security/pending",
  verifyToken,
  requireRole("security", "admin"),
  getPendingSecurity
);

// Admin فقط يحدث الحالة
router.patch(
  "/:id/status",
  verifyToken,
  requireRole("admin"),
  updateStatus
);

// الاستقبال يشوف الطلبات
router.get(
  "/reception",
  verifyToken,
  requireRole("reception", "admin"),
  getReception
);

module.exports = router;