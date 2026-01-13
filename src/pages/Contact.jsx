import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-content">
        <h1 className="contact-title animate-fade-in">GET IN TOUCH</h1>
        <div className="contact-info animate-fade-in">
          <div className="contact-item">
            <h3>Email</h3>
            <p>hello@premiumsneakerlab.com</p>
          </div>
          <div className="contact-item">
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="contact-item">
            <h3>Address</h3>
            <p>
              123 Fashion Street
              <br />
              New York, NY 10001
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
