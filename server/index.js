// index.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import connectDB from './db.js';

// Routes
import userRoutes from './routes/users.js';
import authRoutes from './routes/auth.js';
import batteryRoutes from './routes/battery.js'; // new battery API routes
import passportRoutes from "./routes/passport.js";
import historyRoutes from "./routes/history.js";
import alertsRoutes from "./routes/alerts.js";
import settingsRoutes from "./routes/settings.js";
import profileRouter from "./routes/profile.js";
import auth from './middleware/auth.js';
import { User } from './components/user.js';

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// User & Auth routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/passport",passportRoutes);
app.use("/api/history",historyRoutes);
app.use("/api/alerts",alertsRoutes);
app.use("/api/settings",settingsRoutes);
app.use("/api/profile",profileRouter);

// Battery API routes
app.use('/api/battery', batteryRoutes);

// Root endpoint
app.get('/', (_req, res) => {
  res.send("API is running");
});

// JWT token verify endpoint
app.get('/api/me', auth, async (req, res) => {
  try {
    const me = await User.findById(req.user.id).select('-passwordHash');
    if (!me) return res.status(404).send("User not found");
    res.send(me);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
