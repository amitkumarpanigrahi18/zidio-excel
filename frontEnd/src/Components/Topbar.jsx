import React, { useState, useContext } from "react";
import { FaBell } from "react-icons/fa";
import { ThemeContext } from "../Context/ThemeContext";

export default function Topbar({ onProfile = () => {} }) {
  const [open, setOpen] = useState(false);
  const user = { name: "John Doe" };
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="flex items-center justify-between p-4 border-b bg-white">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold">Excel Analytics</div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className="p-2 rounded hover:bg-gray-100"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
        {/* Debug: show current theme value */}
        <div className="text-sm text-gray-600 dark:text-gray-300">
          Theme: {theme}
        </div>
        <button className="p-2 rounded hover:bg-gray-100">
          <FaBell />
        </button>
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-2 p-1"
          >
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
              JD
            </div>
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow">
              <button onClick={onProfile} className="w-full p-2 text-left">
                Profile
              </button>
              <button className="w-full p-2 text-left">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
