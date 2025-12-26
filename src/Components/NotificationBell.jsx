
import React, { useState } from "react";
import "./NotificationBell.css";

function NotificationBell({ notifications }) {
  const [open, setOpen] = useState(false);

  return (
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
  );
}

export default NotificationBell;

