const express = require(
  "express"
);

const router =
  express.Router();

const {
  adminDashboard,
  residentDashboard,
} = require(
  "../controllers/dashboardController"
);

router.get(
  "/admin",
  adminDashboard
);

router.get(
  "/resident/:flatNumber",
  residentDashboard
);

module.exports = router;