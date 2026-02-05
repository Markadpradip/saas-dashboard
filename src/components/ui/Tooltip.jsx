import React, { useState } from "react";

export default function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className="absolute bottom-full mb-2 px-3 py-1 bg-bg-card text-white text-sm rounded shadow-soft whitespace-nowrap z-50">
          {text}
        </div>
      )}
    </div>
  );
}
