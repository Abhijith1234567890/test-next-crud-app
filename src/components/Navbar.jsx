"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <nav className="border-b border-[var(--border)] bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <h1 className="text-lg">User Dashboard</h1>

      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/users">Users</Link>
        <button onClick={logout} className="btn btn-danger">
          Logout
        </button>
      </div>
      </div>
    </nav>
  );
}
