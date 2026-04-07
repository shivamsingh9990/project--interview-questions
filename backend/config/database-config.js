import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri || typeof uri !== "string") {
    throw new Error(
      "Missing required MONGODB_URI environment variable. Create backend/.env and add MONGODB_URI=your-connection-string."
    );
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
};
