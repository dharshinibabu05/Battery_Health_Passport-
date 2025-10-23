import express from "express";
import Passport from "../components/passport.js";

const router = express.Router();

// POST - create passport
router.post("/", async (req, res) => {
  try {
    const newPassport = new Passport(req.body);
    await newPassport.save();
    res.status(201).json(newPassport);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET by batteryId
router.get("/:batteryId", async (req, res) => {
  try {
    const passport = await Passport.findOne({ batteryId: req.params.batteryId });
    if (!passport) return res.status(404).json({ error: "Battery passport not found" });
    res.json(passport);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
