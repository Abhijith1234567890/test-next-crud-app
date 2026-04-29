import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET(req, { params }) {
  const { id } = await params;

  await connectDB();

  const user = await User.findById(id).select("-password");
  if (!user) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  return Response.json(user);
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const data = await req.json();

  await connectDB();

  const user = await User.findByIdAndUpdate(id, data, { new: true }).select("-password");
  if (!user) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  return Response.json(user);
}

export async function DELETE(req, { params }) {
  const { id } = await params;

  await connectDB();

  const user = await User.findByIdAndDelete(id);
  if (!user) {
    return Response.json({ message: "User not found" }, { status: 404 });
  }

  return Response.json({ message: "Deleted" });
}
