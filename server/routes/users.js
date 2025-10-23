import express from "express";
import bcrypt from "bcrypt";
import { User, registerSchema } from "../components/user.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const existsEmail = await User.findOne({ email: value.email.toLowerCase() });
    if (existsEmail)
      return res.status(409).send("User with this email already exists");

    const existsEV = await User.findOne({ evRegistrationNumber: value.evRegistrationNumber });
    if (existsEV)
      return res.status(409).send("User with this EV Registration Number already exists");

    const passwordHash = await bcrypt.hash(
      value.password,
      Number(process.env.SALT_ROUNDS) || 10
    );

    const user = new User({
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email.toLowerCase(),
      evRegistrationNumber: value.evRegistrationNumber,
      passwordHash,
      evDetails: { model: "", batteryId: "" }, // initialize EV details
      preferences: { theme: "light", temperatureUnit: "°C" } // initialize preferences
    });

    const savedUser = await user.save();

    res.status(201).json({
      id: savedUser._id,
      firstName: savedUser.firstName,
      lastName: savedUser.lastName,
      email: savedUser.email,
      evRegistrationNumber: savedUser.evRegistrationNumber,
      evDetails: savedUser.evDetails,
      preferences: savedUser.preferences
    });

  } catch (err) {
    console.error("Error saving user:", err.message);
    res.status(500).send("Server error while registering user");
  }
});

export default router;
