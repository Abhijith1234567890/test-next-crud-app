"use client";

import { useEffect, useState } from "react";
import UserTable from "@/components/UserTable";
import Loader from "@/components/Loader";
import Link from "next/link";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      const res = await fetch("/api/users");
      const data = await res.json();

      if (!ignore) {
        setUsers(data);
        setLoading(false);
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  const deleteUser = async (id) => {
    const res = await fetch(`/api/users/${id}`, { method: "DELETE" });

    if (res.ok) {
      setUsers((currentUsers) => currentUsers.filter((user) => user._id !== id));
    }
  };

  if (loading) return <Loader />;

  return (
    <main className="container-custom">
      <div className="page-header">
        <h1>Users</h1>
        <Link href="/users/add" className="btn btn-primary">
          Add User
        </Link>
      </div>

      <UserTable users={users} onDelete={deleteUser} />
    </main>
  );
}
