export async function POST() {
  return Response.json({ message: "Logged out" }, {
    headers: {
      "Set-Cookie": "token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    },
  });
}
