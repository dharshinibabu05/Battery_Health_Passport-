// db.js
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.DB;
  if (!uri) {
    console.error("MongoDB connection string (DB) is not defined in .env");
    process.exit(1);
  }

  if (mongoose.connection.readyState === 1) {
    console.log("✅ Already connected to MongoDB");
    return;
  }

  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
