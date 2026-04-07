import mongoose from "mongoose";

export const connectDB = async () => {

    const dbUri = process.env.MONGO_URI;

    if(!dbUri) {
        throw new Error("MONGO_URI is not defined in environment variables");
    }

    try {
        await mongoose.connect(dbUri);
        console.log("Connected to database");
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
}