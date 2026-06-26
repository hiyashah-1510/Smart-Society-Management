const mongoose = require("mongoose");

const visitorSchema =
  new mongoose.Schema(
    {
      visitorName: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      purpose: {
        type: String,
      },

      flatNumber: {
        type: String,
        required: true,
      },

      residentName: {
        type: String,
      },

      visitorType: {
        type: String,
        enum: [
          "Guest",
          "Delivery",
          "Service",
        ],
        default: "Guest",
      },

      status: {
        type: String,
        enum: [
          "Pending",
          "Approved",
          "Rejected",
        ],
        default: "Pending",
      },

      approvedBy: {
        type: String,
      },

      approvedAt: {
        type: Date,
      },

      entryTime: {
        type: Date,
      },

      exitTime: {
        type: Date,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Visitor",
    visitorSchema
  );