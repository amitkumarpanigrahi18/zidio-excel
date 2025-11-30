import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";

export default function Settings() {
  const { user, toggleAi, aiEnabled, updateProfile } = useContext(AuthContext);
  const [tab, setTab] = useState("account");
  const [name, setName] = useState(user?.name || "");
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    setName(user?.name || "");
  }, [user]);

  const saveAccount = async () => {
    if (!user) return;
    const updated = await updateProfile({ name });
    if (updated) {
      alert("Saved");
    } else {
      alert("Save failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="flex gap-4">
        <aside className="w-48">
          <nav className="space-y-2">
            <button
              onClick={() => setTab("account")}
              className={`w-full text-left p-2 rounded ${
                tab === "account" ? "bg-blue-100" : ""
              }`}
            >
              Account
            </button>
            <button
              onClick={() => setTab("preferences")}
              className={`w-full text-left p-2 rounded ${
                tab === "preferences" ? "bg-blue-100" : ""
              }`}
            >
              Preferences
            </button>
            <button
              onClick={() => setTab("notifications")}
              className={`w-full text-left p-2 rounded ${
                tab === "notifications" ? "bg-blue-100" : ""
              }`}
            >
              Notifications
            </button>
            <button
              onClick={() => setTab("security")}
              className={`w-full text-left p-2 rounded ${
                tab === "security" ? "bg-blue-100" : ""
              }`}
            >
              Security
            </button>
            {user?.role === "Admin" && (
              <button
                onClick={() => setTab("admin")}
                className={`w-full text-left p-2 rounded ${
                  tab === "admin" ? "bg-blue-100" : ""
                }`}
              >
                Admin
              </button>
            )}
          </nav>
        </aside>

        <div className="flex-1">
          {tab === "account" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">Account</h2>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-2 border rounded"
                />
                <div>
                  <label className="block text-sm">Email</label>
                  <div className="p-2 border rounded bg-gray-50">
                    {user?.email || "-"}
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <button
                  onClick={saveAccount}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Save
                </button>
              </div>
            </div>
          )}

          {tab === "preferences" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">Preferences</h2>
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <div>Theme (light/dark)</div>
                  <div>
                    <button
                      onClick={toggleTheme}
                      className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                    >
                      {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div>Default chart type</div>
                  <select className="border p-1 rounded">
                    <option>Line</option>
                    <option>Bar</option>
                    <option>Pie</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">Notifications</h2>
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <div>Email notifications</div>
                  <input type="checkbox" defaultChecked />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div>In-app notifications</div>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
            </div>
          )}

          {tab === "security" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">Security</h2>
              <div className="mt-2">
                <div className="mb-2">Change password (mock)</div>
                <div className="grid gap-2">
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
                <div className="mt-4">
                  <button className="px-3 py-1 bg-red-500 text-white rounded">
                    Delete account (mock)
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === "admin" && user?.role === "Admin" && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold">Admin Settings</h2>
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <div>AI integration enabled</div>
                  <button
                    onClick={toggleAi}
                    className="px-3 py-1 bg-blue-500 text-white rounded"
                  >
                    {aiEnabled ? "Disable" : "Enable"}
                  </button>
                </div>
                <div className="mt-2">System upload limit: 50MB (mock)</div>
                <div className="mt-2">
                  Allowed file types: .xls, .xlsx, .csv (mock)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
