import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  await connectDB()

  const users = await User.find().select("-password")

  return Response.json(users)
}

export async function POST(req) {
  const data = await req.json()
  await connectDB()

  const user = await User.create(data)

  return Response.json(user)
}