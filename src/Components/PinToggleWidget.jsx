
import React, { useState } from "react";

function PinToggleWidget() {
  const [pinned, setPinned] = useState(false);

  return (
    <div
      style={{
        position: pinned ? "fixed" : "static",
        bottom: pinned ? "20px" : "auto",
        right: pinned ? "20px" : "auto",
        backgroundColor: "#f5f5f5",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "10px 15px",
        boxShadow: pinned ? "0 4px 8px rgba(0,0,0,0.2)" : "none",
        cursor: "pointer",
      }}
    >
      <p>📌 {pinned ? "Pinned to screen" : "pin"}</p>
      <button onClick={() => setPinned(!pinned)}>
        {pinned ? "Unpin" : "Pin"}
      </button>
    </div>
  );
}

export default PinToggleWidget;


