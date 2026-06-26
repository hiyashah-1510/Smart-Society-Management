const mongoose = require("mongoose");

const familySchema =
  new mongoose.Schema(
    {
      residentId: {
        type:
          mongoose.Schema.Types
            .ObjectId,
        ref: "Resident",
      },

      name: String,

      relation: String,

      age: Number,
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "FamilyMember",
    familySchema
  );