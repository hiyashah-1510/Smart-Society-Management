const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
    {
        residentName: {
            type: String,
            required: true,
        },

        flatNumber: {
            type: String,
            required: true,
        },

        month: {
            type: String,
            required: true,
        },

        invoiceNumber: {
            type: String,
            unique: true,
        },

        paymentMethod: {
            type: String,
            enum: [
                "Cash",
                "UPI",
                "Card",
                "Bank Transfer",
            ],
        },

        amount: {
            type: Number,
            required: true,
        },

        penalty: {
            type: Number,
            default: 0,
        },

        totalAmount: {
            type: Number,
            required: true,
        },

        dueDate: {
            type: Date,
            required: true,
        },

        paymentDate: {
            type: Date,
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Paid",
                "Overdue",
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
        "Bill",
        billSchema
    );