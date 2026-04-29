"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <main className="container-custom">
      <div className="page-header">
        <h1>Dashboard</h1>
        <button onClick={logout} className="btn btn-outline">
          Logout
        </button>
      </div>

      <section className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2>Users</h2>
        <Link href="/users" className="btn btn-primary">
          Open Users
        </Link>
      </section>
    </main>
  );
}
