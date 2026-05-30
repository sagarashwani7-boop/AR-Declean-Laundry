const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
const MONGO_URI = 'mongodb://127.0.0.1:27017/decleanDB';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => console.log('Database Connection Error:', err));

// --- Schema & Model ---
const orderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  service: { type: String, required: true },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// --- APIS ---

// 1. POST Order
app.post('/api/orders', async (req, res) => {
  try {
    const { name, service } = req.body;
    const newOrder = new Order({ name, service });
    await newOrder.save();
    res.status(201).json({ success: true, message: 'Order Placed!', order: newOrder });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. GET Orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. PUT Update Status (DEBUGGING ENABLED)
app.put('/api/orders/:id', async (req, res) => {
  console.log("--> Backend par PUT request aayi hai! ID:", req.params.id);
  console.log("--> Body data:", req.body);

  try {
    const orderId = req.params.id;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId, 
      { status: status }, 
      { new: true }
    );

    if (!updatedOrder) {
      console.log("--> Order MongoDB mein nahi mila!");
      return res.status(404).json({ success: false, message: 'Order nahi mila!' });
    }

    console.log("--> Status successfully update ho gaya!");
    res.status(200).json({ success: true, order: updatedOrder });
  } catch (error) {
    console.log("--> Backend error:", error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// --- SERVER PORT ---
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));