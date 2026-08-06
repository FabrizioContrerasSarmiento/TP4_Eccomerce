import { connectDB } from "./mongodb";
import User from "@/models/User";

export async function getUsers() {
  await connectDB();

  const users = await User.find().sort({ createdAt: -1 }).lean();

  return JSON.parse(JSON.stringify(users));
}
