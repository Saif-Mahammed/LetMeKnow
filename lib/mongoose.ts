import mongoose from "mongoose";
let connection: Promise<typeof mongoose> | null = null;
export async function connectToDB() {
  if (!process.env.MONGODB_URI)
    throw new Error("The product library is temporarily unavailable.");
  if (mongoose.connection.readyState === 1) return;
  if (!connection)
    connection = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
      .catch(() => {
        connection = null;
        throw new Error("The product library is temporarily unavailable.");
      });
  await connection;
}
