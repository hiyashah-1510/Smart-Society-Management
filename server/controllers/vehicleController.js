const Vehicle = require("../models/Vehicle");
const Resident = require("../models/Resident");

// Add Vehicle
exports.addVehicle = async (
  req,
  res
) => {
  try {
    const vehicle =
      await Vehicle.create(
        req.body
      );

    await Resident.findByIdAndUpdate(
      req.body.residentId,
      {
        $push: {
          vehicles: vehicle._id,
        },
      }
    );

    res.status(201).json({
      success: true,
      vehicle,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Vehicles
exports.getVehicles = async (
  req,
  res
) => {
  try {
    const vehicles =
      await Vehicle.find();

    res.status(200).json({
      success: true,
      vehicles,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Single Vehicle
exports.getVehicle = async (
  req,
  res
) => {
  try {
    const vehicle =
      await Vehicle.findById(
        req.params.id
      );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message:
          "Vehicle not found",
      });
    }

    res.status(200).json({
      success: true,
      vehicle,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Vehicle
exports.updateVehicle =
  async (req, res) => {
    try {
      const vehicle =
        await Vehicle.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        vehicle,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Delete Vehicle
exports.deleteVehicle =
  async (req, res) => {
    try {
      await Vehicle.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Vehicle Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };