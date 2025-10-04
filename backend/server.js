import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let otpStore = {}; // simple in-memory store: { email: { otp, expiresAt } }

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success:false, message: "Email required" });

  const otp = generateOTP();
  const expiresAt = Date.now() + 5*60*1000; // 5 minutes
  otpStore[email] = { otp, expiresAt };

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mail = {
      from: `"Talrn Clone" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Talrn OTP Code",
      text: `Your OTP for Talrn registration is: ${otp}. It expires in 5 minutes.`
    };

    await transporter.sendMail(mail);

    return res.json({ success:true, message: "OTP sent" });
  } catch (err) {
    console.error("Mail error:", err);
    return res.status(500).json({ success:false, message: "Failed to send email" });
  }
});

app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ success:false, message: "Email and OTP required" });

  const record = otpStore[email];
  if (!record) return res.json({ success:false, message: "No OTP found for this email" });
  if (record.expiresAt < Date.now()) {
    delete otpStore[email];
    return res.json({ success:false, message: "OTP expired" });
  }
  if (record.otp === otp) {
    delete otpStore[email];
    return res.json({ success:true, message: "OTP verified" });
  }
  return res.json({ success:false, message: "Invalid OTP" });
});

app.get("/", (req, res) => res.send({ status: "ok" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
