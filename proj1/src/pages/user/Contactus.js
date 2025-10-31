// import React from 'react'

// const Contactus = () => {
//   return (
//     <div>Contactus</div>
//   )
// }

// export default Contactus;

// src/components/ContactUs.js

import React, { useState } from 'react';
import './Contactus.css'; // We'll define styles separately

const Contactus = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);

    // You can send formData to your backend or service here.
    // Example: EmailJS, Firebase, Node.js, Formspree

    setSubmitted(true);

    // Reset form (optional)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      {submitted && <p className="success-message">Thank you! We'll get back to you shortly.</p>}
      <form onSubmit={handleSubmit} className="contact-form">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="subject">Subject</label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
        />

        <label htmlFor="message">Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <p>Need help or have feedback?</p>
        <p>Email us at: <a href="mailto:support@healthdetector.com">support@healthdetector.com</a></p>
      </div>
    </div>
  );
};

export default Contactus;
