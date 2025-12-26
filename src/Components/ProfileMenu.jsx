
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

function ProfileMenu({
  userName = "John",
  avatarUrl,
  onHome = () => {},
  onSettings = () => {},
  onSignOut = () => {},
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="profile-container" ref={containerRef}>
      {/* Trigger */}
      <button
        type="button"
        className="profile-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="welcome-text">
          {t("welcome", { defaultValue: "Welcome" })} {userName}!
        </span>
        <span className="avatar">
          {avatarUrl ? (
            <img src={avatarUrl} alt={`${userName} avatar`} />
          ) : (
            <span className="avatar-fallback">
              {userName?.[0]?.toUpperCase() || "U"}
            </span>
          )}
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="profile-dropdown"
          role="menu"
          aria-label="Profile menu"
        >
          <div className="profile-header">
            <strong>{userName}</strong>
          </div>

          <button
            className="profile-item"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onHome();
            }}
          >
            {/* Home icon (SVG) */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 9.5L12 3l9 6.5v11a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-11z" fill="#333"/>
            </svg>
            <span>{t("home", { defaultValue: "Home" })}</span>
          </button>

          <button
            className="profile-item"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSettings();
            }}
          >
            {/* Settings icon (SVG) */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9.4 4a7.4 7.4 0 01-.1 1.2l2.1 1.6-2 3.4-2.5-1a8.7 8.7 0 01-2 .9l-.4 2.7h-4l-.4-2.7a8.7 8.7 0 01-2-.9l-2.5 1-2-3.4 2.1-1.6a7.4 7.4 0 01-.1-1.2c0-.4 0-.8.1-1.2L2.7 9.2l2-3.4 2.5 1c.6-.4 1.3-.7 2-.9l.4-2.7h4l.4 2.7c.7.2 1.4.5 2 .9l2.5-1 2 3.4-2.1 1.6c.1.4.1.8.1 1.2z" fill="#333"/>
            </svg>
            <span>{t("settings", { defaultValue: "Settings" })}</span>
          </button>

          <div className="profile-separator" />

          <button
            className="profile-item danger"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
          >
            {/* Sign out icon (SVG) */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M10 17v-2h4v-6h-4V7h6a1 1 0 011 1v8a1 1 0 01-1 1h-6z" fill="#cc1f1f"/>
              <path d="M8 12l-3-3v2H1v2h4v2l3-3z" fill="#cc1f1f"/>
            </svg>
            <span>{t("signOut", { defaultValue: "Sign out" })}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
