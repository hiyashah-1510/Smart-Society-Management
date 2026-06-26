const Resident = require("../models/Resident");

// Add Resident
exports.addResident = async (
  req,
  res
) => {
  try {
    const resident =
      await Resident.create(req.body);

    res.status(201).json({
      success: true,
      resident,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Residents
exports.getResidents = async (
  req,
  res
) => {
  try {
    const residents =
      await Resident.find()
        .populate("members")
        .populate("vehicles");

    res.status(200).json({
      success: true,
      residents,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Single Resident
exports.getResident = async (
  req,
  res
) => {
  try {
    const resident =
      await Resident.findById(
        req.params.id
      )
        .populate("members")
        .populate("vehicles");

    if (!resident) {
      return res.status(404).json({
        success: false,
        message:
          "Resident not found",
      });
    }

    res.status(200).json({
      success: true,
      resident,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Resident
exports.updateResident =
  async (req, res) => {
    try {
      const resident =
        await Resident.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        resident,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Delete Resident
exports.deleteResident =
  async (req, res) => {
    try {
      await Resident.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Resident Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };