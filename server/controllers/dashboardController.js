const Resident = require(
  "../models/Resident"
);

const Flat = require(
  "../models/Flat"
);

const Visitor = require(
  "../models/Visitor"
);

const Complaint = require(
  "../models/Complaint"
);

const Bill = require(
  "../models/Bill"
);

const FacilityBooking = require(
  "../models/FacilityBooking"
);

// Admin Dashboard
exports.adminDashboard =
  async (req, res) => {
    try {
      const totalResidents =
        await Resident.countDocuments();

      const totalFlats =
        await Flat.countDocuments();

      const occupiedFlats =
        await Flat.countDocuments({
          status: "Occupied",
        });

      const totalVisitors =
        await Visitor.countDocuments();

      const totalComplaints =
        await Complaint.countDocuments();

      const pendingComplaints =
        await Complaint.countDocuments(
          {
            status: {
              $ne: "Closed",
            },
          }
        );

      const totalRevenue =
        await Bill.aggregate([
          {
            $match: {
              status: "Paid",
            },
          },
          {
            $group: {
              _id: null,
              total: {
                $sum:
                  "$totalAmount",
              },
            },
          },
        ]);

      const facilityBookings =
        await FacilityBooking.countDocuments();

      res.status(200).json({
        success: true,

        dashboard: {
          totalResidents,

          totalFlats,

          occupiedFlats,

          vacantFlats:
            totalFlats -
            occupiedFlats,

          totalVisitors,

          totalComplaints,

          pendingComplaints,

          totalRevenue:
            totalRevenue[0]
              ?.total || 0,

          facilityBookings,
        },
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };

// Resident Dashboard
exports.residentDashboard =
  async (req, res) => {
    try {
      const flatNumber =
        req.params.flatNumber;

      const pendingBills =
        await Bill.countDocuments({
          flatNumber,
          status:
            "Pending",
        });

      const activeComplaints =
        await Complaint.countDocuments(
          {
            flatNumber,
            status: {
              $ne: "Closed",
            },
          }
        );

      const bookings =
        await FacilityBooking.countDocuments(
          {
            flatNumber,
          }
        );

      const visitors =
        await Visitor.countDocuments(
          {
            flatNumber,
          }
        );

      res.status(200).json({
        success: true,

        dashboard: {
          pendingBills,

          activeComplaints,

          bookings,

          visitors,
        },
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }
  };