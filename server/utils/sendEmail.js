const nodemailer = require("nodemailer");

const sendEmail = async (
    email,
    subject,
    text
) => {
    const transporter =
        nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "7913hiyashah@gmail.com",

                pass: "ivea obkk vrpv ibdf"
            },
        });

    await transporter.sendMail({
        from: "7913hiyashah@gmail.com",
        to: email,
        subject,
        text,
    });
};

module.exports = sendEmail;