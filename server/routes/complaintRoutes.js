const express = require(
    "express"
);

const router =
    express.Router();

const {
    createComplaint,
    getComplaints,
    getComplaint,
    assignComplaint,
    updateStatus,
    completeComplaint,
    deleteComplaint,
} = require(
    "../controllers/complaintController"
);

// Create Complaint
router.post(
    "/",
    createComplaint
);

// Get All Complaints
router.get(
    "/",
    getComplaints
);

// Get Single Complaint
router.get(
    "/:id",
    getComplaint
);

// Assign Complaint
router.put(
    "/assign/:id",
    assignComplaint
);

// Update Status
router.put(
    "/status/:id",
    updateStatus
);

// Complete Complaint
router.put(
    "/complete/:id",
    completeComplaint
);

// Delete Complaint
router.delete(
    "/:id",
    deleteComplaint
);

module.exports = router;
