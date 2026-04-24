const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const LoginLog = require("../models/LoginLog");

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already in use" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role: "user" });

  await LoginLog.create({ provider: "account", email, success: true });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "Missing fields" });

  const user = await User.findOne({ email });
  if (!user) {
    await LoginLog.create({ provider: "account", email, success: false });
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  await LoginLog.create({ provider: "account", email, success: ok });

  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post("/social", async (req, res) => {
  const { provider, email, name, mode } = req.body || {};
  if (!provider || !email) return res.status(400).json({ message: "Missing fields" });

  // SIMULATED social login (stores log to DB for assignment requirement)
  let user = await User.findOne({ email });

  // For login mode: user must exist
  if (mode === 'login') {
    if (!user) {
      await LoginLog.create({ provider, email, success: false });
      return res.status(404).json({ message: "Account not found. Please sign up first." });
    }
    await LoginLog.create({ provider, email, success: true });
    const token = signToken(user);
    return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  }

  // For signup mode: create user if doesn't exist
  if (!user) {
    const passwordHash = await bcrypt.hash("social_login_dummy", 10);
    user = await User.create({ name: name || "Social User", email, passwordHash, role: "user" });
  }

  await LoginLog.create({ provider, email, success: true });
  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post("/forgot-password", async (req, res) => {
  const { email, newPassword } = req.body || {};
  if (!email || !newPassword) return res.status(400).json({ message: "Missing fields" });

  // Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "Email not found. Please check your email address." });
  }

  // Hash new password and update
  const passwordHash = await bcrypt.hash(newPassword, 10);
  user.passwordHash = passwordHash;
  await user.save();

  res.json({ message: "Password reset successfully! You can now login with your new password." });
});

module.exports = router;
