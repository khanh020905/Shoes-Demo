import React from "react";
import "./Header.css";

const Header = ({ activePage }) => {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <header className="header">
      {activePage === "product" ? (
        <div className="header-with-back">
          <button className="header-back-btn" onClick={handleBack}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 10H5M5 10L10 15M5 10L10 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to Collection</span>
          </button>
          <div className="header-utilities">
            <button className="header-utility-btn" title="Search">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="9"
                  cy="9"
                  r="6"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M13.5 13.5L17 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button className="header-utility-btn" title="Shopping Cart">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 2L3 6V18C3 18.5304 3.21071 19.0391 3.58579 19.4142C3.96086 19.7893 4.46957 20 5 20H15C15.5304 20 16.0391 19.7893 16.4142 19.4142C16.7893 19.0391 17 18.5304 17 18V6L14 2H6Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 6H17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="cart-badge">2</span>
            </button>
            <button className="header-utility-btn" title="Toggle Theme">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17 10.5C16.9 15.2 13 19 8.2 19C4.3 19 1 15.7 1 11.8C1 7 4.8 3.1 9.5 3C9.2 3.6 9 4.3 9 5C9 7.8 11.2 10 14 10C15.4 10 16.7 9.4 17.5 8.5C17.8 9.1 17.9 9.8 17 10.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <nav className="header-nav">
          <a
            href="#home"
            className={`header-link ${activePage === "home" ? "active" : ""}`}
          >
            HOME
          </a>
          <a
            href="#collection"
            className={`header-link ${
              activePage === "collection" ? "active" : ""
            }`}
          >
            COLLECTION
          </a>
          <a
            href="#about"
            className={`header-link ${activePage === "about" ? "active" : ""}`}
          >
            ABOUT
          </a>
          <a
            href="#contact"
            className={`header-link ${
              activePage === "contact" ? "active" : ""
            }`}
          >
            CONTACT
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
