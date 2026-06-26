const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  getBooking,
  approveBooking,
  rejectBooking,
  cancelBooking,
  deleteBooking,
} = require("../controllers/facilityController");

router.post("/", createBooking);

router.get("/", getBookings);

router.get("/:id", getBooking);

router.put("/approve/:id", approveBooking);

router.put("/reject/:id", rejectBooking);

router.put("/cancel/:id", cancelBooking);

router.delete("/:id", deleteBooking);

module.exports = router;