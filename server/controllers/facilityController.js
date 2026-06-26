const FacilityBooking = require("../models/FacilityBooking");

const createNotification = require(
  "../utils/createNotification"
);

// Create Booking
exports.createBooking = async (
  req,
  res
) => {
  try {
    const booking =
      await FacilityBooking.create(
        req.body
      );

    await createNotification(
      "Facility Booking Request",
      `${booking.facility} booking request submitted`,
      "Booking",
      booking.residentName || "All"
    );

    res.status(201).json({
      success: true,
      booking,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Bookings
exports.getBookings = async (
  req,
  res
) => {
  try {
    const bookings =
      await FacilityBooking.find().sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Single Booking
exports.getBooking = async (
  req,
  res
) => {
  try {
    const booking =
      await FacilityBooking.findById(
        req.params.id
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Check Facility Availability
exports.checkAvailability =
  async (req, res) => {
    try {
      const {
        facility,
        bookingDate,
      } = req.query;

      const bookings =
        await FacilityBooking.find({
          facility,
          bookingDate,
          status: "Approved",
        });

      res.status(200).json({
        success: true,
        available:
          bookings.length === 0,
        bookings,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Approve Booking
exports.approveBooking =
  async (req, res) => {
    try {
      const booking =
        await FacilityBooking.findByIdAndUpdate(
          req.params.id,
          {
            status: "Approved",
            approvedBy:
              req.body.approvedBy || "",
            approvedAt:
              new Date(),
          },
          {
            new: true,
          }
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      await createNotification(
        "Facility Booking Approved",
        `${booking.facility} booking approved`,
        "Booking",
        booking.residentName || "All"
      );

      res.status(200).json({
        success: true,
        booking,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Reject Booking
exports.rejectBooking =
  async (req, res) => {
    try {
      const booking =
        await FacilityBooking.findByIdAndUpdate(
          req.params.id,
          {
            status: "Rejected",
          },
          {
            new: true,
          }
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      await createNotification(
        "Facility Booking Rejected",
        `${booking.facility} booking rejected`,
        "Booking",
        booking.residentName || "All"
      );

      res.status(200).json({
        success: true,
        booking,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Cancel Booking
exports.cancelBooking =
  async (req, res) => {
    try {
      const booking =
        await FacilityBooking.findByIdAndUpdate(
          req.params.id,
          {
            status: "Cancelled",
          },
          {
            new: true,
          }
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      await createNotification(
        "Facility Booking Cancelled",
        `${booking.facility} booking cancelled`,
        "Booking",
        booking.residentName || "All"
      );

      res.status(200).json({
        success: true,
        booking,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Delete Booking
exports.deleteBooking =
  async (req, res) => {
    try {
      await FacilityBooking.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Booking Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };