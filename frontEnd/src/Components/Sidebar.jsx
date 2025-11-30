import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import {
  FaTachometerAlt,
  FaUpload,
  FaChartBar,
  FaHistory,
  FaUser,
  FaCog,
  FaUserShield,
  FaBars,
} from "react-icons/fa";

export default function Sidebar({ active = "dashboard", onSelect = () => {} }) {
  const { user } = useContext(AuthContext);
  const [collapsed, setCollapsed] = useState(false);

  const items = [
    { key: "dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { key: "upload", label: "Upload", icon: <FaUpload /> },
    { key: "charts", label: "Charts", icon: <FaChartBar /> },
    { key: "history", label: "History", icon: <FaHistory /> },
    { key: "profile", label: "Profile", icon: <FaUser /> },
    { key: "settings", label: "Settings", icon: <FaCog /> },
  ];

  // insert admin link for admins
  const navItems = [...items];
  if (user?.role === "Admin")
    navItems.splice(4, 0, {
      key: "admin",
      label: "Admin",
      icon: <FaUserShield />,
    });

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
    : "U";

  return (
    <aside
      className={`h-screen p-3 border-r bg-white transition-all ${
        collapsed ? "w-20" : "w-56"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold`}
          >
            {initials}
          </div>
          {!collapsed && (
            <div>
              <div className="font-semibold">{user?.name}</div>
              <div className="text-xs text-gray-500">{user?.role}</div>
            </div>
          )}
        </div>
        <button
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed((c) => !c)}
          className="p-2 rounded hover:bg-gray-100"
        >
          <FaBars />
        </button>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map((it) => (
          <button
            key={it.key}
            onClick={() => onSelect(it.key)}
            className={`flex items-center gap-3 w-full text-left p-2 rounded ${
              active === it.key ? "bg-blue-50 font-medium" : "hover:bg-gray-50"
            }`}
          >
            <span className="text-lg">{it.icon}</span>
            {!collapsed && <span>{it.label}</span>}
          </button>
        ))}
      </nav>

      {!collapsed && (
        <div className="mt-auto text-sm text-gray-500">
          <div className="mt-6">© YourApp</div>
        </div>
      )}
    </aside>
  );
}
