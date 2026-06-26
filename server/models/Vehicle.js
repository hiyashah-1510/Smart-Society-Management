const mongoose = require("mongoose");

const vehicleSchema =
  new mongoose.Schema(
    {
      residentId: {
        type:
          mongoose.Schema.Types
            .ObjectId,
        ref: "Resident",
      },

      vehicleNumber: String,

      vehicleType: String,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Vehicle",
    vehicleSchema
  );