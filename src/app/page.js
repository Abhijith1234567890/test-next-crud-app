import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

export default async function Home() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET);
      redirect("/dashboard");
    } catch {
      // Invalid tokens fall through to the landing page.
    }
  }

  return (
    <main className="container-custom flex min-h-screen items-center">
      <section className="mx-auto w-full max-w-xl text-center">
        <h1>User Management System</h1>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/login" className="btn btn-primary">
            Login
          </a>
          <a href="/register" className="btn btn-outline">
            Register
          </a>
        </div>
      </section>
    </main>
  );
}
