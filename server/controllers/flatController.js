const Flat = require("../models/Flat");

// Add Flat
exports.addFlat = async (
  req,
  res
) => {
  try {
    const flat = await Flat.create(
      req.body
    );

    res.status(201).json({
      success: true,
      flat,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Flats
exports.getFlats = async (
  req,
  res
) => {
  try {
    const flats =
      await Flat.find();

    res.status(200).json({
      success: true,
      flats,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Single Flat
exports.getFlat = async (
  req,
  res
) => {
  try {
    const flat =
      await Flat.findById(
        req.params.id
      );

    if (!flat) {
      return res.status(404).json({
        success: false,
        message:
          "Flat not found",
      });
    }

    res.status(200).json({
      success: true,
      flat,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Flat
exports.updateFlat = async (
  req,
  res
) => {
  try {
    const flat =
      await Flat.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      flat,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Flat
exports.deleteFlat = async (
  req,
  res
) => {
  try {
    await Flat.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message:
        "Flat Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};