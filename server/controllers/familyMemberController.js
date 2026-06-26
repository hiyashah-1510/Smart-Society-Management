const FamilyMember = require("../models/FamilyMember");
const Resident = require("../models/Resident");

// Add Family Member
exports.addFamilyMember = async (
  req,
  res
) => {
  try {
    const member =
      await FamilyMember.create(
        req.body
      );

    await Resident.findByIdAndUpdate(
      req.body.residentId,
      {
        $push: {
          members: member._id,
        },
      }
    );

    res.status(201).json({
      success: true,
      member,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Family Members
exports.getFamilyMembers =
  async (req, res) => {
    try {
      const members =
        await FamilyMember.find();

      res.status(200).json({
        success: true,
        members,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };

// Delete Family Member
exports.deleteFamilyMember =
  async (req, res) => {
    try {
      await FamilyMember.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Family Member Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  };