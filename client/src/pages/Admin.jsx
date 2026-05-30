import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Admin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // FIXED: Database se orders fetch karne ke liye sirf GET request chahiye thi
  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/orders');
      setOrders(response.data); // Backend se aaya hua array state mein save hoga
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  // Status update karne ka function
  const handleStatusUpdate = async (orderId, currentStatus) => {
    // Agar pehle se completed hai toh kuch mat karo
    if (currentStatus === 'Completed') return;

    try {
      // Backend PUT API ko hit karna aur status 'Completed' bhejna
      const response = await axios.put(`http://localhost:5000/api/orders/${orderId}`, {
        status: 'Completed'
      });

      if (response.data.success) {
        alert("Order status updated to Completed!");
        fetchOrders(); // Table ko refresh karne ke liye dobara data fetch karna
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Status update nahi ho paya.");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Admin Dashboard</h1>
      <h3>Received Orders (Live from MongoDB)</h3>

      {loading ? (
        <p>Loading orders...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th>Name</th>
              <th>Service</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No orders found in database.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td>{order.service}</td>
                  <td style={{ 
                    color: order.status === 'Pending' ? 'orange' : 'green', 
                    fontWeight: 'bold' 
                  }}>
                    {order.status}
                  </td>
                  <td>
                    {order.status === 'Pending' ? (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, order.status)}
                        style={{
                          backgroundColor: '#4CAF50',
                          color: 'white',
                          border: 'none',
                          padding: '5px 10px',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Mark as Completed
                      </button>
                    ) : (
                      <span style={{ color: '#888', fontStyle: 'italic' }}>Done ✓</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: '20px' }}>
        <Link to="/" style={{ color: '#00adb5', fontWeight: 'bold', textDecoration: 'none' }}>
          ← Back to Customer Page
        </Link>
      </div>
    </div>
  );
}

export default Admin;