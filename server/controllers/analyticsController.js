const Resident = require("../models/Resident");
const Visitor = require("../models/Visitor");
const Complaint = require("../models/Complaint");
const Bill = require("../models/Bill");
const FacilityBooking = require("../models/FacilityBooking");
const Notice = require("../models/Notice");

// Admin Dashboard
exports.getAdminAnalytics =
    async (req, res) => {
        try {
            const totalResidents =
                await Resident.countDocuments();


            const occupiedFlats =
                await Resident.countDocuments();

            const totalVisitors =
                await Visitor.countDocuments();

            const totalComplaints =
                await Complaint.countDocuments();

            const openComplaints =
                await Complaint.countDocuments({
                    status: "Open",
                });

            const resolvedComplaints =
                await Complaint.countDocuments({
                    status: "Resolved",
                });

            const pendingVisitors =
                await Visitor.countDocuments({
                    status: "Pending",
                });

            const approvedVisitors =
                await Visitor.countDocuments({
                    status: "Approved",
                });

            const paidBills =
                await Bill.find({
                    status: "Paid",
                });

            const totalRevenue =
                paidBills.reduce(
                    (sum, bill) =>
                        sum +
                        bill.totalAmount,
                    0
                );

            const facilityUsage =
                await FacilityBooking.countDocuments();

            res.status(200).json({
                success: true,
                analytics: {
                    totalResidents,
                    occupiedFlats,
                    totalVisitors,
                    totalComplaints,
                    openComplaints,
                    resolvedComplaints,
                    pendingVisitors,
                    approvedVisitors,
                    totalRevenue,
                    facilityUsage,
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
exports.getResidentAnalytics =
    async (req, res) => {
        try {
            const pendingBills =
                await Bill.countDocuments({
                    status: "Pending",
                });


            const activeComplaints =
                await Complaint.countDocuments({
                    status: {
                        $nin: [
                            "Resolved",
                            "Closed",
                        ],
                    },
                });

            const upcomingBookings =
                await FacilityBooking.countDocuments({
                    status: "Approved",
                });

            const recentNotices =
                await Notice.find()
                    .sort({
                        createdAt: -1,
                    })
                    .limit(5);

            const visitorRequests =
                await Visitor.countDocuments({
                    status: "Pending",
                });

            res.status(200).json({
                success: true,
                analytics: {
                    pendingBills,
                    activeComplaints,
                    upcomingBookings,
                    recentNotices,
                    visitorRequests,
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
