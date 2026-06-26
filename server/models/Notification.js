const mongoose = require("mongoose");

const notificationSchema =
new mongoose.Schema(
{
title: {
type: String,
required: true,
},


  message: {
    type: String,
    required: true,
  },

  type: {
    type: String,
    enum: [
      "Visitor",
      "Complaint",
      "Payment",
      "Booking",
      "Announcement",
    ],
    default: "Announcement",
  },

  recipient: {
    type: String,
    default: "All",
  },

  recipientRole: {
    type: String,
    enum: [
      "admin",
      "resident",
      "security",
      "maintenance",
      "all",
    ],
    default: "all",
  },

  isRead: {
    type: Boolean,
    default: false,
  },

  actionLink: {
    type: String,
    default: "",
  },
},
{
  timestamps: true,
}


);

module.exports =
mongoose.model(
"Notification",
notificationSchema
);
