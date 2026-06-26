const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "Electrical",
        "Plumbing",
        "Water Supply",
        "Cleaning",
        "Security",
        "Parking",
        "Lift",
        "Other",
      ],
      required: true,
    },

    residentName: {
      type: String,
      required: true,
    },

    flatNumber: {
      type: String,
      required: true,
    },

    residentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    assignedTo: {
      type: String,
      default: "",
    },

    priority: {
      type: String,
      enum: [
        "Low",
        "Medium",
        "High",
        "Emergency",
      ],
      default: "Medium",
    },

    image: {
      type: String,
      default: "",
    },

    completionImage: {
      type: String,
      default: "",
    },

    completionNote: {
      type: String,
      default: "",
    },

    resolvedAt: {
      type: Date,
    },

    status: {
      type: String,
      enum: [
        "Open",
        "Assigned",
        "In Progress",
        "Resolved",
        "Closed",
      ],
      default: "Open",
    },

    history: [
      {
        status: {
          type: String,
        },

        updatedBy: {
          type: String,
        },

        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Complaint",
  complaintSchema
);