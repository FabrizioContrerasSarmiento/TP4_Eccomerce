"use client";

import { useState } from "react";

export default function UserManager({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);

  async function deleteUser(id) {
    try {
      const response = await fetch(`/api/users/${id}/delete`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Error al eliminar");
      }

      setUsers((current) => current.filter((user) => user._id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="min-w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Registered</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="border-t">
              <td className="px-4 py-3">{user.name}</td>

              <td className="px-4 py-3">{user.email}</td>

              <td className="px-4 py-3">
                {new Date(user.createdAt).toLocaleDateString("es-AR", {
                  timeZone: "America/Argentina/Buenos_Aires",
                })}{" "}
                -{" "}
                {new Date(user.createdAt).toLocaleTimeString("es-AR", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "America/Argentina/Buenos_Aires",
                })}
              </td>

              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => deleteUser(user._id)}
                  className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <p className="p-6 text-center text-slate-500">No users found.</p>
      )}
    </div>
  );
}
