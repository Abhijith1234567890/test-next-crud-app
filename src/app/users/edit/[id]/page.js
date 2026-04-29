"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import UserForm from "@/components/UserForm";

export default function EditUser() {
  const [data, setData] = useState(null);
  const { id } = useParams();
  const router = useRouter();

  useEffect(() => {
    let ignore = false;

    async function loadUser() {
      const res = await fetch(`/api/users/${id}`);
      const user = await res.json();

      if (!ignore) {
        setData(user);
      }
    }

    if (id) {
      loadUser();
    }

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSubmit = async (form) => {
    const res = await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/users");
    }
  };

  if (!data) {
    return (
      <main className="container-custom">
        <p className="empty-state">Loading user...</p>
      </main>
    );
  }

  return (
    <main className="container-custom">
      <div className="mb-6 text-center">
        <h1>Edit User</h1>
      </div>

      <UserForm initialData={data} onSubmit={handleSubmit} />
    </main>
  );
}
