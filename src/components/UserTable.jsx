"use client";

import Link from "next/link";

export default function UserTable({ users, onDelete }) {
  if (users.length === 0) {
    return <p className="empty-state">No users found.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <div className="flex flex-wrap gap-2">
                <Link href={`/users/edit/${user._id}`} className="btn btn-outline">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(user._id)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
