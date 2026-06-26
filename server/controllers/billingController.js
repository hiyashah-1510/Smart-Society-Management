const Bill = require("../models/Bill");

const createNotification = require(
  "../utils/createNotification"
);

// Generate Bill
exports.createBill = async (
  req,
  res
) => {
  try {
    const {
      amount,
      penalty = 0,
    } = req.body;

    const bill =
      await Bill.create({
        ...req.body,

        invoiceNumber:
          `INV-${Date.now()}`,

        totalAmount:
          Number(amount) +
          Number(penalty),
      });

    await createNotification(
      "Maintenance Bill Generated",
      `Bill generated for Flat ${bill.flatNumber}`,
      "Payment",
      bill.residentName ||
        "All"
    );

    res.status(201).json({
      success: true,
      bill,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Get All Bills
exports.getBills = async (
  req,
  res
) => {
  try {
    const bills =
      await Bill.find().sort({
        createdAt: -1,
      });

    const today =
      new Date();

    for (const bill of bills) {
      if (
        bill.status ===
          "Pending" &&
        bill.dueDate < today
      ) {
        bill.status =
          "Overdue";

        if (
          bill.penalty === 0
        ) {
          bill.penalty =
            100;

          bill.totalAmount =
            bill.amount +
            bill.penalty;
        }

        await bill.save();
      }
    }

    res.status(200).json({
      success: true,
      bills,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Get Single Bill
exports.getBill = async (
  req,
  res
) => {
  try {
    const bill =
      await Bill.findById(
        req.params.id
      );

    if (!bill) {
      return res.status(404).json({
        success: false,
        message:
          "Bill not found",
      });
    }

    res.status(200).json({
      success: true,
      bill,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Mark Bill Paid
exports.payBill = async (
  req,
  res
) => {
  try {
    const existingBill =
      await Bill.findById(
        req.params.id
      );

    if (
      !existingBill
    ) {
      return res.status(404).json({
        success: false,
        message:
          "Bill not found",
      });
    }

    if (
      existingBill.status ===
      "Paid"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Bill already paid",
      });
    }

    const bill =
      await Bill.findByIdAndUpdate(
        req.params.id,
        {
          status: "Paid",

          paymentDate:
            new Date(),
        },
        {
          new: true,
        }
      );

    await createNotification(
      "Bill Payment Received",
      `Payment received for Flat ${bill.flatNumber}`,
      "Payment",
      bill.residentName ||
        "All"
    );

    res.status(200).json({
      success: true,
      bill,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message:
        err.message,
    });
  }
};

// Update Bill
exports.updateBill =
  async (
    req,
    res
  ) => {
    try {
      const updateData = {
        ...req.body,
      };

      if (
        req.body.amount ||
        req.body.penalty
      ) {
        updateData.totalAmount =
          Number(
            req.body.amount ||
              0
          ) +
          Number(
            req.body.penalty ||
              0
          );
      }

      const bill =
        await Bill.findByIdAndUpdate(
          req.params.id,
          updateData,
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        bill,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Get Overdue Bills
exports.getOverdueBills =
  async (
    req,
    res
  ) => {
    try {
      const bills =
        await Bill.find({
          status:
            "Overdue",
        });

      res.status(200).json({
        success: true,
        bills,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Revenue Summary
exports.getRevenueSummary =
  async (
    req,
    res
  ) => {
    try {
      const paidBills =
        await Bill.find({
          status:
            "Paid",
        });

      const totalRevenue =
        paidBills.reduce(
          (
            total,
            bill
          ) =>
            total +
            bill.totalAmount,
          0
        );

      res.status(200).json({
        success: true,
        totalRevenue,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Monthly Revenue
exports.getMonthlyRevenue =
  async (
    req,
    res
  ) => {
    try {
      const revenue =
        await Bill.aggregate([
          {
            $match: {
              status:
                "Paid",
            },
          },
          {
            $group: {
              _id:
                "$month",

              totalRevenue:
                {
                  $sum:
                    "$totalAmount",
                },
            },
          },
        ]);

      res.status(200).json({
        success: true,
        revenue,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Resident Bill History
exports.getResidentBills =
  async (
    req,
    res
  ) => {
    try {
      const bills =
        await Bill.find({
          flatNumber:
            req.params.flatNumber,
        });

      res.status(200).json({
        success: true,
        bills,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Delete Bill
exports.deleteBill =
  async (
    req,
    res
  ) => {
    try {
      await Bill.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Bill Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };