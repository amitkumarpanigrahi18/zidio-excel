import React, { useContext } from "react";
import RecentUploads from "./RecentUploads";
import { AuthContext } from "../Context/AuthContext";

const Hero = ({ onNavigate = () => {} }) => {
  const { user, uploads } = useContext(AuthContext);

  const u = user || {
    name: "User",
    lastLogin: "-",
    stats: { uploads: 0, charts: 0 },
    role: "-",
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">👋 Welcome back, {u.name}!</h1>
          <p className="text-sm text-gray-500">Last login: {u.lastLogin}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate("upload")}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            ⬆️ Upload
          </button>
          <button
            onClick={() => onNavigate("charts")}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            📈 Charts
          </button>
          <button
            onClick={() => onNavigate("history")}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            📜 History
          </button>
        </div>
      </header>

      <section className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-lg">
          <div className="text-sm text-gray-500 flex items-center gap-2">
            📄 Files Uploaded
          </div>
          <div className="text-2xl font-semibold">{u.stats?.uploads ?? 0}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-lg">
          <div className="text-sm text-gray-500 flex items-center gap-2">
            📊 Charts Generated
          </div>
          <div className="text-2xl font-semibold">{u.stats?.charts ?? 0}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-lg">
          <div className="text-sm text-gray-500 flex items-center gap-2">
            👤 Role
          </div>
          <div className="text-2xl font-semibold">{u.role}</div>
        </div>
      </section>

      <section>
        <RecentUploads uploads={uploads} />
      </section>
    </div>
  );
};

export default Hero;
