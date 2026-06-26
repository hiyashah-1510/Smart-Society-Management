const express = require(
  "express"
);

const router =
  express.Router();

const {
  createBill,
  getBills,
  getBill,
  payBill,
  updateBill,
  deleteBill,
  getOverdueBills,
  getRevenueSummary,
  getMonthlyRevenue,
  getResidentBills,
} = require(
  "../controllers/billController"
);

// Create Bill
router.post(
  "/",
  createBill
);

// Get All Bills
router.get(
  "/",
  getBills
);

// Get Overdue Bills
router.get(
  "/overdue",
  getOverdueBills
);

// Revenue Summary
router.get(
  "/revenue",
  getRevenueSummary
);

// Monthly Revenue
router.get(
  "/monthly-revenue",
  getMonthlyRevenue
);

// Resident Bill History
router.get(
  "/resident/:flatNumber",
  getResidentBills
);

// Get Single Bill
router.get(
  "/:id",
  getBill
);

// Mark Paid
router.put(
  "/pay/:id",
  payBill
);

// Update Bill
router.put(
  "/:id",
  updateBill
);

// Delete Bill
router.delete(
  "/:id",
  deleteBill
);

module.exports =
  router;