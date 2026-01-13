import React, { useState } from "react";
import "./ProductDetail.css";

// Product data - in a real app, this would come from props or an API
const productData = {
  1: {
    id: 1,
    name: "AIR MAX CRIMSON",
    subtitle: "PERFORMANCE SERIES",
    tagline: "PERFORMANCE LIFESTYLE",
    price: 145,
    originalPrice: 189,
    image: `${import.meta.env.BASE_URL}images/red-air-max.png`,
    description:
      "Nothing as fly, nothing as comfortable, nothing as proven. The Air Max stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.",
    colors: ["#DC2626", "#4A90FF", "#FFFFFF", "#9CA3AF"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    features: [
      "Visible Air-Sole unit",
      "Foam midsole",
      "Rubber Waffle outsole",
      "Padded collar",
    ],
  },
  2: {
    id: 2,
    name: "AIR MAX 99 EDITION",
    subtitle: "RETRO HERITAGE 99",
    tagline: "PERFORMANCE LIFESTYLE",
    price: 180,
    originalPrice: 220,
    image: `${import.meta.env.BASE_URL}images/beige-air-max.png`,
    description:
      "Nothing as fly, nothing as comfortable, nothing as proven. The Air Max stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.",
    colors: ["#DC2626", "#4A90FF", "#FFFFFF", "#9CA3AF"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    features: [
      "Premium suede and mesh upper",
      "Max Air cushioning",
      "Visible Air-Sole unit",
      "Durable rubber outsole",
    ],
  },
  3: {
    id: 3,
    name: "VOLT SPEEDSTER",
    subtitle: "RACING ELITE",
    tagline: "RACING PERFORMANCE",
    price: 160,
    originalPrice: 195,
    image: `${import.meta.env.BASE_URL}images/volt-speedster.png`,
    description:
      "Built for speed demons and performance enthusiasts. The Volt Speedster combines futuristic design with cutting-edge technology for the ultimate racing experience.",
    colors: ["#84CC16", "#4A90FF", "#FFFFFF", "#1F2937"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    features: [
      "Lightweight mesh construction",
      "ZoomX foam cushioning",
      "Carbon fiber plate",
      "Enhanced energy return",
    ],
  },
};

const ProductDetail = ({ productId = "2" }) => {
  const product = productData[productId] || productData[2];
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(2); // Default to US 9
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        <div className="product-detail-grid">
          {/* Product Image */}
          <div className="product-detail-image-section animate-fade-in">
            <div className="product-detail-image-wrapper">
              <div className="product-card-shape-1"></div>
              <div className="product-card-shape-2"></div>
              <div className="product-image-glow"></div>
              <img
                src={product.image}
                alt={product.name}
                className="product-detail-main-image"
              />
            </div>
          </div>

          {/* Product Info */}
          <div
            className="product-detail-info animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="product-detail-header">
              <span className="product-tagline">{product.tagline}</span>
              <h1 className="product-detail-title">{product.name}</h1>
            </div>

            <div className="product-detail-pricing">
              <span className="product-detail-price">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="product-detail-original-price">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="product-detail-description">{product.description}</p>

            {/* Color Selection */}
            <div className="product-options">
              <label className="option-label">SELECT COLOR</label>
              <div className="color-selector">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-option ${
                      selectedColor === index ? "selected" : ""
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(index)}
                    aria-label={`Color option ${index + 1}`}
                  >
                    {selectedColor === index && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M13.5 4.5L6 12L2.5 8.5"
                          stroke={color === "#FFFFFF" ? "#000" : "#fff"}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="product-options">
              <div className="option-header">
                <label className="option-label">SELECT SIZE</label>
                <a href="#size-guide" className="size-guide-link">
                  Size Guide
                </a>
              </div>
              <div className="size-selector">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    className={`size-option ${
                      selectedSize === index ? "selected" : ""
                    }`}
                    onClick={() => setSelectedSize(index)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button className="btn-buy-now">
              BUY NOW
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
                <path
                  d="M13 10C13 11.0609 12.5786 12.0783 11.8284 12.8284C11.0783 13.5786 10.0609 14 9 14C7.93913 14 6.92172 13.5786 6.17157 12.8284C5.42143 12.0783 5 11.0609 5 10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Product Features */}
            <div className="product-features">
              <h3 className="features-title">KEY FEATURES</h3>
              <ul className="features-list">
                {product.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M13.5 4.5L6 12L2.5 8.5"
                        stroke="#4A90FF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Actions */}
      <div className="product-sidebar-actions">
        <button className="sidebar-action-btn" title="Share">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="15"
              cy="5"
              r="3"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="5"
              cy="10"
              r="3"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="15"
              cy="15"
              r="3"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M7.5 11.5L12.5 13.5M12.5 6.5L7.5 8.5"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>

        <button className="sidebar-action-btn" title="Add to Favorites">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 17.5L8.5 16.25C4 12.25 1 9.5 1 6.25C1 3.5 3 1.5 5.5 1.5C7 1.5 8.5 2.25 9.5 3.5C10.5 2.25 12 1.5 13.5 1.5C16 1.5 18 3.5 18 6.25C18 9.5 15 12.25 10.5 16.25L10 17.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Footer */}
      <footer className="product-detail-footer">
        <div className="footer-left">
          <p className="footer-copyright">© 2024 PREMIUM FOOTWEAR GLOBAL.</p>
        </div>
        <div className="footer-right">
          <a href="#privacy" className="footer-link">
            PRIVACY POLICY
          </a>
          <a href="#terms" className="footer-link">
            TERMS OF SERVICE
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ProductDetail;
