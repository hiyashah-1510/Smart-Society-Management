const Complaint = require("../models/Complaint");
const createNotification = require("../utils/createNotification");

// Create Complaint
exports.createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({
      ...req.body,
      image: req.file?.filename || "",
      history: [
        {
          status: "Open",
          updatedBy: req.user?.name || "System",
          updatedAt: new Date(),
        },
      ],
    });

    res.status(201).json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All Complaints
exports.getComplaints = async (req, res) => {
  try {
    let filter = {};

    // Residents see only their complaints
    if (req.user?.role === "resident") {
      filter.residentName = req.user.name;
    }

    // Maintenance sees assigned complaints
    if (req.user?.role === "maintenance") {
      filter.assignedTo = req.user.name;
    }

    const complaints = await Complaint.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      complaints,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Single Complaint
exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Assign Complaint
exports.assignComplaint = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can assign complaints",
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    complaint.assignedTo = req.body.assignedTo;
    complaint.status = "Assigned";

    complaint.history.push({
      status: "Assigned",
      updatedBy: req.user.name,
      updatedAt: new Date(),
    });

    await complaint.save();

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update Status
exports.updateStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    complaint.status = req.body.status;

    complaint.history.push({
      status: req.body.status,
      updatedBy: req.user?.name || "System",
      updatedAt: new Date(),
    });

    await complaint.save();

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Complete Complaint
exports.completeComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    complaint.status = "Resolved";
    complaint.completionNote = req.body.completionNote || "";
    complaint.completionImage = req.file?.filename || "";
    complaint.resolvedAt = new Date();

    complaint.history.push({
      status: "Resolved",
      updatedBy: req.user?.name || "System",
      updatedAt: new Date(),
    });

    await complaint.save();

    await createNotification(
      "Complaint Resolved",
      `${complaint.title} has been resolved`,
      "Complaint",
      complaint.residentName || "All"
    );

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete Complaint
exports.deleteComplaint = async (req, res) => {
  try {
    await Complaint.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Complaint Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};