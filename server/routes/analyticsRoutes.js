const express = require("express");

const router =
    express.Router();

const {
    getAdminAnalytics,
    getResidentAnalytics,
} = require(
    "../controllers/analyticsController"
);

// Admin Dashboard Analytics
router.get(
    "/admin",
    getAdminAnalytics
);

// Resident Dashboard Analytics
router.get(
    "/resident",
    getResidentAnalytics
);

module.exports = router;
