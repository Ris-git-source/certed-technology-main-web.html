const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/sigma")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ================= USER SCHEMA ================= */

const UserSchema = new mongoose.Schema({
  email: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

/* ================= ENQUIRY SCHEMA ================= */

const EnquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  courseName: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Enquiry = mongoose.model("Enquiry", EnquirySchema);

/* ================= REGISTER API ================= */

app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    email,
    password: hashedPassword
  });

  await newUser.save();

  res.json({ message: "User Registered Successfully" });
});

/* ================= LOGIN API ================= */

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ message: "User Not Found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.json({ message: "Invalid Password" });
  }

  res.json({ message: "Login Successful" });
});

/* ================= ENQUIRY API ================= */

app.post("/api/enquiry", async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();

    res.status(200).json({ message: "Enquiry Submitted Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= SERVER ================= */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});