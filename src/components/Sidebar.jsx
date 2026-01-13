import React from "react";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="logo-icon"
        >
          <defs>
            <linearGradient
              id="shoe-gradient"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4facfe" />
              <stop offset="50%" stopColor="#00f2fe" />
              <stop offset="100%" stopColor="#43e97b" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M9 25L5 34V38C5 40.2 6.8 42 9 42H37C39.2 42 41 40.2 41 38V28.5C41 24.5 38.5 21 34.8 19.5L29 17L26.5 11.5C25.5 9.3 23.3 8 20.9 8H16C13.8 8 12 9.8 12 12V25H9Z"
            fill="url(#shoe-gradient)"
            filter="url(#glow)"
          />
          <path
            d="M14 36H34"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M32 18L38 12"
            stroke="url(#shoe-gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            className="speed-line"
          />
          <path
            d="M35 22L42 15"
            stroke="url(#shoe-gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            className="speed-line-2"
          />
        </svg>
      </div>

      <div className="sidebar-text">
        <span>STYLE NEVER DIES</span>
      </div>
    </aside>
  );
};

export default Sidebar;
