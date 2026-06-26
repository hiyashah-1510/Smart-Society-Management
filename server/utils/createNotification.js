const Notification = require(
    "../models/Notification"
);

const createNotification =
    async (
        title,
        message,
        type,
        recipient = "All"
    ) => {
        await Notification.create({
            title,
            message,
            type,
            recipient,
        });
    };

module.exports =
    createNotification;