const Visitor = require(
    "../models/Visitor"
);

const createNotification =
    require(
        "../utils/createNotification"
    );

// Add Visitor
exports.addVisitor = async (
    req,
    res
) => {
    try {
        const visitor =
            await Visitor.create({
                ...req.body,
                entryTime: new Date(),
            });

        res.status(201).json({
            success: true,
            visitor,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

// Get All Visitors
exports.getVisitors = async (
    req,
    res
) => {
    try {
        const visitors =
            await Visitor.find().sort({
                createdAt: -1,
            });

        res.status(200).json({
            success: true,
            visitors,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

// Approve Visitor
exports.approveVisitor =
    async (req, res) => {
        try {
            const visitor =
                await Visitor.findByIdAndUpdate(
                    req.params.id,
                    {
                        status: "Approved",
                        approvedBy:
                            req.body.approvedBy,
                        approvedAt:
                            new Date(),
                    },
                    {
                        new: true,
                    }
                );


            if (!visitor) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Visitor not found",
                });
            }

            await createNotification(
                "Visitor Approved",
                `Visitor ${visitor.visitorName} approved for Flat ${visitor.flatNumber}`,
                "Visitor",
                visitor.residentName ||
                "All"
            );

            res.status(200).json({
                success: true,
                message:
                    "Visitor Approved Successfully",
                visitor,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };


// Reject Visitor
exports.rejectVisitor =
    async (req, res) => {
        try {
            const visitor =
                await Visitor.findByIdAndUpdate(
                    req.params.id,
                    {
                        status: "Rejected",
                    },
                    {
                        new: true,
                    }
                );

            res.status(200).json({
                success: true,
                visitor,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }
    };

// Visitor Exit
exports.visitorExit =
    async (req, res) => {
        try {
            const visitor =
                await Visitor.findByIdAndUpdate(
                    req.params.id,
                    {
                        exitTime:
                            new Date(),
                    },
                    {
                        new: true,
                    }
                );

            res.status(200).json({
                success: true,
                visitor,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }
    };

// Delete Visitor
exports.deleteVisitor =
    async (req, res) => {
        try {
            await Visitor.findByIdAndDelete(
                req.params.id
            );

            res.status(200).json({
                success: true,
                message:
                    "Visitor Deleted",
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }
    };