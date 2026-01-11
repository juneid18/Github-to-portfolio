import nodemailer from "nodemailer";

export const sendmail = async ({ email, otp }) => {
  try {
    // Configure transporter using environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.NODEMAILERUSER,
        pass: process.env.NODEMAILERPASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.NODEMAILERUSER || 'no-reply@example.com',
      to: email,
      subject: "Your Verification Code",
      html: `<p>Your OTP is: <strong>${otp}</strong></p>`,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    return info;
  } catch (error) {
    console.error("Email send error:", {
      error: error.message,
      stack: error.stack,
    });
    throw new Error(`Failed to send email: ${error.message}`);
  }
};