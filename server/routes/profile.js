import express from "express";
import { User } from "../components/user.js";
import authMiddleware from "../middleware/auth.js"; // your JWT middleware

const router = express.Router();

// GET current user's profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash"); // exclude password
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update current user's profile
router.put("/", authMiddleware, async (req, res) => {
  try {
    const { firstName, lastName, email, evRegistrationNumber } = req.body;

    // Optional: prevent updating to existing email or EV number
    if (email) {
      const existingEmail = await User.findOne({ email, _id: { $ne: req.user.id } });
      if (existingEmail) return res.status(409).json({ error: "Email already in use" });
    }

    if (evRegistrationNumber) {
      const existingEV = await User.findOne({ evRegistrationNumber, _id: { $ne: req.user.id } });
      if (existingEV) return res.status(409).json({ error: "EV Registration Number already in use" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { firstName, lastName, email, evRegistrationNumber } },
      { new: true }
    ).select("-passwordHash");

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
