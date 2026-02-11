import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8081/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: ""
        });
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">CONTACT US</h2>

      <div className="contact-container">
        <div className="contact-left">
          <h3>Get in Touch</h3>
          <p>
            Whether you are a school looking for a lab, a college needing a CoE,
            or a student wanting to learn, we are here to help.
          </p>

          <div className="contact-item">
            <strong>📍 Location</strong>
            <p>Andhra Pradesh, India</p>
          </div>

          <div className="contact-item">
            <strong>📧 Email</strong>
            <p>info@keshavaeliteprojects.com</p>
          </div>

          <div className="contact-item">
            <strong>🌐 Website</strong>
            <p>www.keshavaeliteprojects.com</p>
          </div>
        </div>

        <div className="contact-right">
          <h3>Send a Message</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
