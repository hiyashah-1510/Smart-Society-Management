const mongoose = require("mongoose");

const pollSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    options: [
      {
        option: String,
        votes: {
          type: Number,
          default: 0,
        },
      },
    ],

    votedResidents: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: [
        "Active",
        "Closed",
      ],
      default: "Active",
    },

    endDate: Date,
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model(
    "Poll",
    pollSchema
  );