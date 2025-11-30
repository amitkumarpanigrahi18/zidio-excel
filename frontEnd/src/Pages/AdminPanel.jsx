import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function AdminPanel() {
  const {
    users,
    globalStats,
    deleteUser,
    resetPassword,
    deactivateUser,
    aiEnabled,
    toggleAi,
  } = useContext(AuthContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold">Global Usage</h2>
        <div className="mt-2">
          <div>Uploads: {globalStats.uploads}</div>
          <div>Charts: {globalStats.charts}</div>
          <div>Top user: {globalStats.topUsers?.[0]?.name ?? "—"}</div>
        </div>
      </section>

      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold">AI Integration</h2>
        <div className="mt-2">
          <div>Enabled: {aiEnabled ? "Yes" : "No"}</div>
          <button
            onClick={toggleAi}
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
          >
            Toggle AI
          </button>
        </div>
      </section>

      <section className="mb-6 bg-white p-4 rounded shadow">
        <h2 className="font-semibold">User Management</h2>
        <div className="mt-2 space-y-2">
          {users.map((u) => (
            <div key={u.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">
                  {u.name} {u.active ? "" : "(deactivated)"}
                </div>
                <div className="text-sm">
                  {u.email} — {u.role}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => resetPassword(u.id)}
                  className="px-2 py-1 bg-yellow-300 rounded"
                >
                  Reset PW
                </button>
                <button
                  onClick={() => deactivateUser(u.id)}
                  className="px-2 py-1 bg-red-300 rounded"
                >
                  Deactivate
                </button>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="px-2 py-1 bg-gray-300 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
