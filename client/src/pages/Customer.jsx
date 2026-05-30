import {useState} from "react";
import "./Customer.css";

function Customer() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, service })
      });
      const data = await response.json();
      if (data.success) {
        alert("Order Placed Successfully!");
        setName("");
        setService("");
      } else {
        alert("Failed to place order: ");
      }
    } catch (error) {
      alert(" Backend server se connect karne mein error: ");

    } 
  };

  return (
    <div className="main-container">
      {/*Hero Containt*/}
      <div className="hero-section">
        <h1>AR Declean Laundry Service</h1>
        <p>
          Professional Laundry & Dry Cleaning With Pickup and Delivery
        </p>
      </div>

      
      <div className="booking-card">
        <h2>Book a Service</h2>
        <form onSubmit={handleSubmit}>
          <input type="text"
          placeholder="Enter Your Name" 
          value={name}
          onChange={(e) =>setName(e.target.value)}
          required/>

          <select 
          value={ service}
          onChange={(e) => setService(e.target.value)}>
            <option>Wash & Iron</option>
            <option>Dry Clean</option>
            <option>Premium Laundry</option>
            <option>Shoe Cleaning</option>
          </select>

          <button type="submit">Submit Order</button>
        </form>
      </div>

    
      <div className="service-section">
        <h2>Our Service</h2>

        <div className="service-grid">
          <div className="service-card">
            <h3>Wash & Iron</h3>
            <p>Fast washing and ironing service for daily clothes</p>
          </div>

          <div className="service-card">
            <h3>Dry Cleaning</h3>
            <p>Professional dry cleaning for premium garments.</p>
          </div>

          <div className="service-card">
            <h3>Pickup & Delivery</h3>
            <p>Free pickup and doorstep delivery service.</p>
          </div>

          <div className="service-card">
            <h3>Shoe Cleaning</h3>
            <p>Deep shoe cleaning and whitening service</p>
          </div>
        </div>
      </div>

      
      <div className="contact-section">
        <h2>Contact Us</h2>

        <p>Ghaziabad, Uttar pradesh</p>
        <p>8810570391</p>
        <p>sagarashwani7@gmail.com</p>
      </div>

      
      <footer>
        <p>2026 AR Declean Laundry Service</p>
      </footer>
      </div>
  );
}
export default Customer;