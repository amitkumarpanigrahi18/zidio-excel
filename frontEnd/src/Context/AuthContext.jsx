import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

const API = (path) => {
  const base = import.meta.env.VITE_API_BASE || "http://localhost:4000";
  return `${base}${path}`;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [globalStats, setGlobalStats] = useState({
    uploads: 0,
    charts: 0,
    topUsers: [],
  });
  const [aiEnabled, setAiEnabled] = useState(false);
  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    // load initial data
    fetch(API("/api/auth/me"))
      .then((r) => r.json())
      .then((u) => setUser(u))
      .catch(() => {});

    fetch(API("/api/users"))
      .then((r) => r.json())
      .then((list) => setUsers(list))
      .catch(() => {});

    fetch(API("/api/uploads"))
      .then((r) => r.json())
      .then((list) => setUploads(list))
      .catch(() => {});

    fetch(API("/api/settings"))
      .then((r) => r.json())
      .then((s) => {
        setAiEnabled(Boolean(s.aiEnabled));
        setGlobalStats((g) => ({ ...g, uploadLimitMB: s.uploadLimitMB }));
      })
      .catch(() => {});
  }, []);

  const updateProfile = async (patch) => {
    try {
      const res = await fetch(API("/api/users/me"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const updated = await res.json();
      setUser(updated);
      setUsers((us) =>
        us.map((u) => (u.id === updated.id ? { ...u, ...updated } : u))
      );
      return updated;
    } catch (e) {
      return null;
    }
  };

  const resetPassword = async (userId) => {
    await fetch(API(`/api/users/${userId}/reset-password`), { method: "POST" });
    setUsers((us) =>
      us.map((u) => (u.id === userId ? { ...u, resetRequested: true } : u))
    );
  };

  const deactivateUser = async (userId) => {
    await fetch(API(`/api/users/${userId}/deactivate`), { method: "POST" });
    setUsers((us) =>
      us.map((u) => (u.id === userId ? { ...u, active: false } : u))
    );
  };

  const deleteUser = async (userId) => {
    await fetch(API(`/api/users/${userId}`), { method: "DELETE" });
    setUsers((us) => us.filter((u) => u.id !== userId));
  };

  const assignRole = async (userId, role) => {
    await fetch(API(`/api/users/${userId}/role`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    setUsers((us) => us.map((u) => (u.id === userId ? { ...u, role } : u)));
  };

  const toggleAi = async () => {
    const res = await fetch(API("/api/settings/toggle-ai"), { method: "POST" });
    const data = await res.json();
    setAiEnabled(Boolean(data.aiEnabled));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        uploads,
        globalStats,
        aiEnabled,
        updateProfile,
        resetPassword,
        deactivateUser,
        deleteUser,
        assignRole,
        toggleAi,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
