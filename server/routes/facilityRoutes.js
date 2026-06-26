const express = require(
    "express"
);

const router =
    express.Router();

const {
    createBooking,
    getBookings,
    getBooking,
    checkAvailability,
    approveBooking,
    rejectBooking,
    cancelBooking,
    deleteBooking,
} = require(
    "../controllers/facilityController"
);

// Create Booking
router.post(
    "/",
    createBooking
);

// Get All Bookings
router.get(
    "/",
    getBookings
);

// Check Availability
router.get(
    "/availability",
    checkAvailability
);

// Get Single Booking
router.get(
    "/:id",
    getBooking
);

// Approve Booking
router.put(
    "/approve/:id",
    approveBooking
);

// Reject Booking
router.put(
    "/reject/:id",
    rejectBooking
);

// Cancel Booking
router.put(
    "/cancel/:id",
    cancelBooking
);

// Delete Booking
router.delete(
    "/:id",
    deleteBooking
);

module.exports = router;