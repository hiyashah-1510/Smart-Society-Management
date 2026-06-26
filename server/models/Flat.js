const mongoose = require("mongoose");

const flatSchema =
  new mongoose.Schema(
    {
      flatNumber: {
        type: String,
        required: true,
      },

      floor: String,

      status: {
        type: String,
        enum: [
          "Occupied",
          "Vacant",
        ],
        default: "Vacant",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Flat",
    flatSchema
  );