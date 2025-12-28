import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURL =
      process.env.MONGO_URL || "mongodb://localhost:27017/docker-app";

    const conn = await mongoose.connect(mongoURL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error}`);
    process.exit(1);
  }
};

export default connectDB;
