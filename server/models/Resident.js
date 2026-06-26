const mongoose = require("mongoose");

const residentSchema =
    new mongoose.Schema(
        {
            name: {
                type: String,
                required: true,
            },

            email: {
                type: String,
                required: true,
            },

            phone: {
                type: String,
                required: true,
            },

            flatNumber: {
                type: String,
                required: true,
            },

            occupancyType: {
                type: String,
                enum: [
                    "Owner",
                    "Tenant",
                ],
                default: "Owner",
            },

            // Tenant Information
            tenantName: {
                type: String,
                default: "",
            },

            tenantPhone: {
                type: String,
                default: "",
            },

            tenantStartDate: {
                type: Date,
            },

            tenantEndDate: {
                type: Date,
            },

            members: [
                {
                    type:
                        mongoose.Schema.Types.ObjectId,
                    ref: "FamilyMember",
                },
            ],

            vehicles: [
                {
                    type:
                        mongoose.Schema.Types.ObjectId,
                    ref: "Vehicle",
                },
            ],
        },
        {
            timestamps: true,
        }


    );

module.exports =
    mongoose.model(
        "Resident",
        residentSchema
    );
