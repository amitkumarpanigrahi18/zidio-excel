import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";

export default function Profile() {
  const {
    user,
    users,
    updateProfile,
    resetPassword,
    deactivateUser,
    deleteUser,
    assignRole,
  } = useContext(AuthContext);
  const [tab, setTab] = useState("overview");
  // avoid reading properties of null before user is loaded
  const [name, setName] = useState(user?.name ?? "");
  const [organization, setOrganization] = useState(user?.organization ?? "");
  const [picPreview, setPicPreview] = useState(null);

  // sync local form state when user is loaded/changes
  React.useEffect(() => {
    setName(user?.name ?? "");
    setOrganization(user?.organization ?? "");
  }, [user]);

  if (!user) return <div className="p-6">Loading...</div>;

  const onPic = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPicPreview(url);
  };

  const save = () => updateProfile({ name, organization });

  return (
    <div className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Profile</h1>
          <div className="text-sm text-gray-500">Manage your account</div>
        </div>
        <div className="space-x-2">
          <button
            onClick={() => setTab("overview")}
            className={`px-3 py-1 rounded ${
              tab === "overview" ? "bg-blue-100" : ""
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setTab("account")}
            className={`px-3 py-1 rounded ${
              tab === "account" ? "bg-blue-100" : ""
            }`}
          >
            Account
          </button>
          <button
            onClick={() => setTab("activity")}
            className={`px-3 py-1 rounded ${
              tab === "activity" ? "bg-blue-100" : ""
            }`}
          >
            Activity
          </button>
        </div>
      </div>

      {tab === "overview" && (
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1 bg-white p-4 rounded shadow">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden mb-2">
                {picPreview ? (
                  <img
                    src={picPreview}
                    alt="pic"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    JD
                  </div>
                )}
              </div>
              <input type="file" onChange={onPic} />
              <div className="mt-4 text-center">
                <div className="font-semibold">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
                <div className="text-sm text-gray-500">Role: {user.role}</div>
              </div>
            </div>
          </div>

          <div className="col-span-2 space-y-4">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Edit Details</h3>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-2 border rounded"
                />
                <input
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="p-2 border rounded"
                />
              </div>
              <div className="mt-2">
                <button
                  onClick={save}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Save
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">Usage</h3>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="p-2 bg-gray-50 rounded">
                  Files uploaded: {user.stats?.uploads ?? 0}
                </div>
                <div className="p-2 bg-gray-50 rounded">
                  Charts: {user.stats?.charts ?? 0}
                </div>
                <div className="p-2 bg-gray-50 rounded">
                  Last login: {user.lastLogin}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "account" && (
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Account Settings</h3>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div>
              <label className="block text-sm">Email (read-only)</label>
              <div className="p-2 border rounded bg-gray-50">{user.email}</div>
            </div>
            <div>
              <label className="block text-sm">Change Password</label>
              <div className="grid gap-2 mt-2">
                <input
                  placeholder="Current password"
                  className="p-2 border rounded"
                />
                <input
                  placeholder="New password"
                  className="p-2 border rounded"
                />
                <input
                  placeholder="Confirm password"
                  className="p-2 border rounded"
                />
                <button className="px-3 py-1 bg-blue-600 text-white rounded">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "activity" && (
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Recent Activity</h3>
          <div className="mt-2 text-sm text-gray-500">
            No recent activity (mock).
          </div>
        </div>
      )}

      {user.role === "Admin" && (
        <div className="mt-4 bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Admin: User Management</h3>
          <div className="mt-2 space-y-2">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium">
                    {u.name} {u.active ? "" : "(deactivated)"}
                  </div>
                  <div className="text-sm text-gray-500">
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
                  <button
                    onClick={() =>
                      assignRole(u.id, u.role === "Admin" ? "User" : "Admin")
                    }
                    className="px-2 py-1 bg-blue-200 rounded"
                  >
                    {u.role === "Admin" ? "Demote" : "Promote"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
