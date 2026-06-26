const mongoose = require("mongoose");

const facilityBookingSchema =
    new mongoose.Schema(
        {
            residentName: {
                type: String,
                required: true,
            },


            flatNumber: {
                type: String,
                required: true,
            },

            facility: {
                type: String,
                enum: [
                    "Club House",
                    "Gymnasium",
                    "Community Hall",
                    "Swimming Pool",
                    "Sports Court",
                    "Garden Area",
                ],
                required: true,
            },

            bookingDate: {
                type: Date,
                required: true,
            },

            timeSlot: {
                type: String,
                required: true,
            },

            purpose: {
                type: String,
                default: "",
            },

            approvedBy: {
                type: String,
                default: "",
            },

            approvedAt: {
                type: Date,
            },

            status: {
                type: String,
                enum: [
                    "Pending",
                    "Approved",
                    "Rejected",
                    "Cancelled",
                ],
                default: "Pending",
            },
        },
        {
            timestamps: true,
        }


    );

module.exports =
    mongoose.model(
        "FacilityBooking",
        facilityBookingSchema
    );
