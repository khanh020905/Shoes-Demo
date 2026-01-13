import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">
      <div className="about-content">
        <h1 className="about-title animate-fade-in">ABOUT US</h1>
        <div className="about-text animate-fade-in">
          <p>
            Welcome to Premium Sneaker Lab, where innovation meets style. We're
            dedicated to delivering cutting-edge footwear that pushes the
            boundaries of performance and design.
          </p>
          <p>
            Our collection features meticulously crafted sneakers that blend
            modern aesthetics with advanced technology, ensuring every step you
            take is both comfortable and stylish.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
