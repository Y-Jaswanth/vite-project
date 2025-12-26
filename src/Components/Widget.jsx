
import React, { useState } from "react";

function Widget({ widget, onDelete }) {
  const [pinned, setPinned] = useState(false);

  const widgetStyle = {
    position: pinned ? "fixed" : "static",
    bottom: pinned ? "20px" : "auto",
    right: pinned ? "20px" : "auto",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    width: "250px",
    boxShadow: pinned ? "0 4px 8px rgba(0,0,0,0.2)" : "none",
    zIndex: 1000,
  };

  return (
    <div style={widgetStyle} className="widget">
      <div className="title">{widget.title}</div>
      <p>{widget.desc}</p>

      <button
        className="btn secondary"
        onClick={() => onDelete(widget.id)}
        style={{ marginRight: "10px" }}
      >
        Delete
      </button>

      <button
        className="btn"
        onClick={() => setPinned(!pinned)}
      >
        {pinned ? "Unpin" : "Pin"}
      </button>
    </div>
  );
}

export default Widget;


