import React, { useState } from "react";
import { AuthProvider } from "./Context/AuthContext";
import { ThemeProvider } from "./Context/ThemeContext";
import Sidebar from "./Components/Sidebar";
import Topbar from "./Components/Topbar";
import Hero from "./Components/Hero";
import UploadCard from "./Components/UploadCard";
import Profile from "./Components/Profile";
import AdminPanel from "./Pages/AdminPanel";
import Settings from "./Pages/Settings";
import ChartsView from "./Components/ChartsView";
import History from "./Pages/History";

function App() {
  const [view, setView] = useState("dashboard");

  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Topbar onProfile={() => setView("profile")} />
          <div className="flex flex-1">
            <Sidebar active={view} onSelect={setView} />
            <main className="flex-1 p-6">
              {view === "dashboard" && <Hero onNavigate={setView} />}
              {view === "upload" && <UploadCard />}
              {view === "charts" && <ChartsView />}
              {view === "history" && <History />}
              {view === "profile" && <Profile />}
              {view === "settings" && <Settings />}
              {view === "admin" && <AdminPanel />}
            </main>
          </div>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}
export default App;
