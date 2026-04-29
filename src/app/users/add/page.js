"use client";

import { useRouter } from "next/navigation";
import UserForm from "@/components/UserForm";

export default function AddUser() {
  const router = useRouter();

  const handleSubmit = async (data) => {
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    router.push("/users");
  };

  return (
    <main className="container-custom">
      <div className="mb-6 text-center">
        <h1>Add User</h1>
      </div>

      <UserForm onSubmit={handleSubmit} />
    </main>
  );
}
