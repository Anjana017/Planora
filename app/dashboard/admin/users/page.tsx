"use client";

import { useEffect, useState } from "react";
import { Search, Loader2, Users } from "lucide-react";
type User = {
  id: string;
  name: string;
  email: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/users");

      if (!res.ok) throw new Error("Failed");

      const data = await res.json();

      // 🔥 IMPORTANT FIX
      setUsers(Array.isArray(data) ? data : data.users || []);
    } catch (err) {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Delete this user?")) return;

    try {
      setDeleting(id);

      const res = await fetch(`/api/admin/users?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error();

      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Delete failed");
    } finally {
      setDeleting(null);
    }
  };

  if (loading)
    return (
      <div className="p-6 text-white flex items-center gap-2">
        <Loader2 className="animate-spin" /> Loading users...
      </div>
    );

  if (error)
    return (
      <div className="p-6 text-red-400">
        {error}
        <button onClick={fetchUsers} className="ml-4 underline">
          Retry
        </button>
      </div>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-white/12 bg-white/10 backdrop-blur-xl p-6">
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">Users</h1>
            <p className="text-sm text-white/60">
              Manage platform users
            </p>
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/60" />
              <input
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 rounded-xl bg-white/10 text-white text-sm"
              />
            </div>

            
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-white/12 bg-white/10 overflow-hidden">
        <div className="px-6 py-4 flex justify-between border-b border-white/10">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Users className="w-5 h-5" /> All Users
          </div>
          <span className="text-white/60 text-sm">
            {users.length} total
          </span>
        </div>

        <table className="w-full text-sm">
          <thead className="text-white/60">
            <tr>
              <th className="px-6 py-3 text-left">User</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-white/10">
                <td className="px-6 py-4">
                  <div className="text-white font-medium">{u.name}</div>
                  <div className="text-xs text-white/50">{u.id}</div>
                </td>

                <td className="px-6 py-4 text-white/80">
                  {u.email}
                </td>

                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end">
  <button
    onClick={() => handleDeleteUser(u.id)}
    disabled={deleting === u.id}
    className="px-4 py-1.5 bg-red-500 text-white text-xs font-medium rounded-lg hover:bg-red-600 transition"
  >
    {deleting === u.id ? "Deleting..." : "Delete"}
  </button>
</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="p-6 text-center text-white/50">
            No users found
          </div>
        )}
      </div>
    </div>
  );
}