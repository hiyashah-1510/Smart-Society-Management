const mongoose = require("mongoose");

const noticeSchema =
    new mongoose.Schema(
        {
            title: {
                type: String,
                required: true,
            },


            description: {
                type: String,
                required: true,
            },

            type: {
                type: String,
                enum: [
                    "Notice",
                    "Emergency",
                    "Event",
                    "Meeting",
                    "Maintenance",
                ],
                default: "Notice",
            },

            publishDate: {
                type: Date,
                default: Date.now,
            },

            createdBy: {
                type: String,
                default: "Admin",
            },
        },
        {
            timestamps: true,
        }


    );

module.exports =
    mongoose.model(
        "Notice",
        noticeSchema
    );
