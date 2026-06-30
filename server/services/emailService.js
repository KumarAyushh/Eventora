const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const sendOtpEmail = async (email, otp) => {
  try {
    const mailOptions = {
      from: `"Eventora Team" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "Verify Your Eventora Account",
      html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e5e7eb; border-radius: 8px;">
        
        <h2 style="color:#2563eb; margin-bottom:20px;">
            Welcome to Eventora 🎉
        </h2>

        <p>Hello,</p>

        <p>
            Thank you for signing up with <strong>Eventora</strong>.
            Please use the OTP below to verify your account.
        </p>

        <div style="
            text-align:center;
            margin:30px 0;
            padding:20px;
            background:#f3f4f6;
            border-radius:8px;
        ">
            <span style="
                font-size:32px;
                font-weight:bold;
                letter-spacing:8px;
                color:#2563eb;
            ">
                ${otp}
            </span>
        </div>

        <p>
            This OTP is valid for <strong>5 minutes</strong>.
        </p>

        <p>
            If you didn't request this verification, you can safely ignore this email.
        </p>

        <hr style="margin:30px 0;">

        <p style="color:gray; font-size:13px;">
            Regards,<br>
            <strong>Team Eventora</strong>
        </p>

    </div>
    `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw new Error("Failed to send OTP email");
  }
};

module.exports = sendOtpEmail;
