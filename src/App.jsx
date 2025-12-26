

import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import SideNav from "./Components/SideNav";
import Home from "./Pages/Home";
import "./App.css";
import "./i18n/i18n";

function App() {
  const [layout, setLayout] = useState("top");
  const [notifications, setNotifications] = useState([]);

  const toggleLayout = () => {
    setLayout((prev) => (prev === "top" ? "side" : "top"));
  };

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:5000");

    ws.onopen = () => {
      console.log("🔗 WebSocket connected");
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setNotifications((prev) => [...prev, data]); // ✅ Store notifications
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };

    return () => ws.close();
  }, []);

  return (
    <div className={`app-container layout-${layout}`}>
      {layout === "top" && (
        <Navbar
          onToggleLayout={toggleLayout}
          onRestartTour={() => window.dispatchEvent(new CustomEvent("restart-tour"))}
          onSearch={(q) => alert("Search: " + q)}
          notifications={notifications} // ✅ Pass notifications
        />
      )}

      <div className={`layout ${layout}`}>
        {layout === "side" && (
          <Navbar
            onToggleLayout={toggleLayout}
            onRestartTour={() => window.dispatchEvent(new CustomEvent("restart-tour"))}
            onSearch={(q) => alert("Search: " + q)}
            notifications={notifications} // ✅ Pass notifications
          />
        )}
        <Home />
      </div>
    </div>
  );
}

export default App;

