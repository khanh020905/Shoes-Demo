import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <div className="home-content">
        <div className="home-text animate-slide-in">
          <h1 className="home-title">ULTRA </h1>
          <h1 className="home-title text-right">SPEED</h1>
          <div className="home-subtitle">RUN & DASH</div>
          <div className="home-price">$150</div>
          <p className="home-description">
            Engineered for those who never stop. The Ultra Speed Sole delivers
            unparalleled responsiveness and cutting-edge cushioning for the
            ultimate running experience and your daily activities.
          </p>
          <button className="btn home-cta">BUY IT NOW</button>
        </div>

        <div className="home-product">
          <div className="product-glow"></div>
          <div className="product-spotlight"></div>
          <div className="product-image-wrapper animate-float">
            <img
              src={`${import.meta.env.BASE_URL}images/gray-hero-sneaker.png`}
              alt="Ultra Speed Sneaker"
              className="product-image"
            />
          </div>
        </div>
      </div>

      <div className="home-footer">
        <div className="home-footer-item">
          <span className="footer-label">LIGHTWEIGHT</span>
          <span className="footer-value">260 GRAMS</span>
        </div>
        <div className="home-footer-separator"></div>
        <div className="home-footer-item">
          <span className="footer-label">100% BREATHABLE</span>
        </div>

        <div className="home-pagination">
          <button className="pagination-dot active"></button>
          <button className="pagination-dot"></button>
        </div>
      </div>
    </div>
  );
};

export default Home;
