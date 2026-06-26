const Notification = require(
    "../models/Notification"
);

// Create Notification
exports.createNotification =
    async (req, res) => {
        try {
            const notification =
                await Notification.create(
                    req.body
                );


            res.status(201).json({
                success: true,
                notification,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Get All Notifications
exports.getNotifications =
    async (req, res) => {
        try {
            const notifications =
                await Notification.find().sort({
                    createdAt: -1,
                });


            res.status(200).json({
                success: true,
                notifications,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Get Single Notification
exports.getNotification =
    async (req, res) => {
        try {
            const notification =
                await Notification.findById(
                    req.params.id
                );


            res.status(200).json({
                success: true,
                notification,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Get Unread Notifications
exports.getUnreadNotifications =
    async (req, res) => {
        try {
            const notifications =
                await Notification.find({
                    isRead: false,
                });


            res.status(200).json({
                success: true,
                notifications,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Notification Count
exports.getNotificationCount =
    async (req, res) => {
        try {
            const count =
                await Notification.countDocuments({
                    isRead: false,
                });


            res.status(200).json({
                success: true,
                count,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Mark As Read
exports.markAsRead =
    async (req, res) => {
        try {
            const notification =
                await Notification.findByIdAndUpdate(
                    req.params.id,
                    {
                        isRead: true,
                    },
                    {
                        new: true,
                    }
                );


            res.status(200).json({
                success: true,
                notification,
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Mark All As Read
exports.markAllAsRead =
    async (req, res) => {
        try {
            await Notification.updateMany(
                {},
                {
                    isRead: true,
                }
            );


            res.status(200).json({
                success: true,
                message:
                    "All Notifications Read",
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };

// Delete Notification
exports.deleteNotification =
    async (req, res) => {
        try {
            await Notification.findByIdAndDelete(
                req.params.id
            );


            res.status(200).json({
                success: true,
                message:
                    "Notification Deleted",
            });
        } catch (err) {
            res.status(500).json({
                success: false,
                message:
                    err.message,
            });
        }


    };
