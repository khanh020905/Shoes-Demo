import React from "react";
import "./Collection.css";

const products = [
  {
    id: 1,
    name: "AIR MAX CRIMSON",
    category: "PERFORMANCE SERIES",
    price: 145,
    image: `${import.meta.env.BASE_URL}images/red-air-max.png`,
    featured: false,
  },
  {
    id: 2,
    name: "RETRO HERITAGE 99",
    category: "LIFESTYLE CLASSIC",
    price: 180,
    image: `${import.meta.env.BASE_URL}images/beige-air-max.png`,
    featured: true,
  },
  {
    id: 3,
    name: "VOLT SPEEDSTER",
    category: "RACING ELITE",
    price: 160,
    image: `${import.meta.env.BASE_URL}images/volt-speedster.png`,
    featured: false,
  },
];

const Collection = () => {
  const handleProductClick = (productId) => {
    window.location.hash = `product/${productId}`;
  };

  return (
    <div className="collection">
      <div className="collection-content">
        <div className="collection-header animate-fade-in">
          <h1 className="collection-title">
            THE COLLECTION <span className="text-accent">.02</span>
          </h1>
          <p className="collection-description">
            Experience the next evolution of comfort and style. Our latest
            curated selection features high-performance silhouettes redesigned
            for the modern urban landscape.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="product-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleProductClick(product.id)}
            >
              {product.featured && (
                <div className="product-badge badge">LIMITED EDITION</div>
              )}

              <div className="product-image-wrapper">
                <div
                  className={`product-image-bg ${
                    product.featured ? "featured" : ""
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                </div>
              </div>

              <div className="product-info">
                <div className="product-details">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                </div>
                <div className="product-price">${product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="collection-watermark">MAX</div>

      <footer className="collection-footer">
        <div className="footer-left">
          <p className="footer-copyright">
            © 2024 PREMIUM SNEAKER LAB. ALL RIGHTS RESERVED.
          </p>
        </div>
        <div className="footer-right">
          <a href="#privacy" className="footer-link">
            PRIVACY
          </a>
          <a href="#terms" className="footer-link">
            TERMS
          </a>
          <a href="#shipping" className="footer-link">
            SHIPPING
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Collection;
