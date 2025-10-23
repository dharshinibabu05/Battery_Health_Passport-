import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, loginSchema } from "../components/user.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const user = await User.findOne({ evRegistrationNumber: value.evRegistrationNumber });
    if (!user)
      return res.status(401).send("Invalid EV Registration Number or password");

    const ok = await bcrypt.compare(value.password, user.passwordHash);
    if (!ok)
      return res.status(401).send("Invalid EV Registration Number or password");

    const token = jwt.sign(
      { id: user._id, evRegistrationNumber: user.evRegistrationNumber, name: user.firstName },
      process.env.JWT_SECRET || "dev_secret_change_me"
    );

    res.send({
      message: "Logged in successfully",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        evRegistrationNumber: user.evRegistrationNumber,
        evDetails: user.evDetails,
        preferences: user.preferences 
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

export default router;
