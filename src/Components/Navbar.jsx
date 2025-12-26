
import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import "../App.css";
import logo from "../assets/images/Mastercard-logo.svg";
import TimezoneBar from "./TimezoneBar";

function Navbar({ onToggleLayout, onRestartTour, onSearch, notifications }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);        // notifications popup
  const [profileOpen, setProfileOpen] = useState(false); // profile dropdown
  const profileRef = useRef(null);

  // Close profile menu on outside click / Esc
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Handlers for profile menu actions (replace with your navigation/auth logic)
  const handleHome = () => {
    setProfileOpen(false);
    // e.g., navigate("/");
    console.log("Go Home");
  };

  const handleSettings = () => {
    setProfileOpen(false);
    // e.g., navigate("/settings");
    console.log("Open Settings");
  };

  const handleSignOut = () => {
    setProfileOpen(false);
    // e.g., auth.signOut();
    console.log("Sign out");
  };

  return (
    <nav className="navbar nav-logo">
      <div className="nav-left">
        <div className="nav-logo">
          <img
            src={logo}
            style={{
              width: "35px",
              height: "35px",
              marginRight: "8px",
              borderRadius: "4px",
              objectFit: "contain",
            }}
            alt="logo"
          />
          {t("brand")}
          <TimezoneBar />
        </div>

        <ul className="nav-links">
          <li className="nav-item header">{t("home")}</li>
          <li className="nav-item">{t("about")}</li>
          <li className="nav-item">{t("contact")}</li>
        </ul>
      </div>

      <div className="nav-right">
        {/* ✅ Notification Bell */}
        <div className="notification-container">
          <div className="bell-icon" onClick={() => setOpen(!open)}>
            🔔
            {notifications.length > 0 && (
              <span className="badge">{notifications.length}</span>
            )}
          </div>

          {open && (
            <div className="notification-popup">
              {notifications.length === 0 ? (
                <p>No notifications</p>
              ) : (
                notifications.map((note) => (
                  <div key={note.id} className="notification-item">
                    <strong>{note.title}</strong>
                    <p>{note.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* ✅ Profile Menu */}
        <div className="profile-container" ref={profileRef}>
          <button
            type="button"
            className="profile-trigger"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((v) => !v)}
          >
            <span className="welcome-text">
              {t("welcome", { defaultValue: "Welcome" })} John!
            </span>
            <span className="avatar">
              {/* If you have an avatar URL, use an <img src={url} /> here */}
              <span className="avatar-fallback">J</span>
            </span>
          </button>

          {profileOpen && (
            <div className="profile-dropdown" role="menu" aria-label="Profile menu">
              <div className="profile-header">
                <strong>John</strong>
              </div>

              <button className="profile-item" role="menuitem" onClick={handleHome}>
                {/* Home icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 9.5L12 3l9 6.5v11a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-11z" fill="#333"/>
                </svg>
                <span>{t("home", { defaultValue: "Home" })}</span>
              </button>

              <button className="profile-item" role="menuitem" onClick={handleSettings}>
                {/* Settings icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9.4 4a7.4 7.4 0 01-.1 1.2l2.1 1.6-2 3.4-2.5-1a8.7 8.7 0 01-2 .9l-.4 2.7h-4l-.4-2.7a8.7 8.7 0 01-2-.9l-2.5 1-2-3.4 2.1-1.6a7.4 7.4 0 01-.1-1.2c0-.4 0-.8.1-1.2L2.7 9.2l2-3.4 2.5 1c.6-.4 1.3-.7 2-.9l.4-2.7h4l.4 2.7c.7.2 1.4.5 2 .9l2.5-1 2 3.4-2.1 1.6c.1.4.1.8.1 1.2z" fill="#333"/>
                </svg>
                <span>{t("settings", { defaultValue: "Settings" })}</span>
              </button>

              <div className="profile-separator" />

              <button className="profile-item danger" role="menuitem" onClick={handleSignOut}>
                {/* Sign out icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M10 17v-2h4v-6h-4V7h6a1 1 0 011 1v8a1 1 0 01-1 1h-6z" fill="#cc1f1f"/>
                  <path d="M8 12l-3-3v2H1v2h4v2l3-3z" fill="#cc1f1f"/>
                </svg>
                <span>{t("signOut", { defaultValue: "Sign out" })}</span>
              </button>
            </div>
          )}
        </div>

        {/* ✅ Search */}
        <div className="search-group">
          <input
            className="search-input"
            placeholder={t("searchPlaceholder")}
            onKeyDown={(e) => e.key === "Enter" && onSearch(e.target.value)}
          />
          <button className="search-btn">🔍</button>
        </div>

        <button className="btn secondary" onClick={onToggleLayout}>
          {t("toggleLayout")}
        </button>
        <button className="btn secondary" onClick={onRestartTour}>
          {t("restartTour")}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
