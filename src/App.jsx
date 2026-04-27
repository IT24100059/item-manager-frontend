import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://item-manager-backend-hkp7.onrender.com/api/items';
function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', discount: '0' });

  // Load items when page loads
  useEffect(() => {
    axios.get(API_URL).then(res => setItems(res.data));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, formData);
    setFormData({ name: '', price: '', discount: '0' }); // Clear form
    const res = await axios.get(API_URL); // Refresh list
    setItems(res.data);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Item Manager</h1>
      
      {/* Add Item Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Item Name" required />
        <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" required />
        <input type="number" name="discount" value={formData.discount} onChange={handleChange} placeholder="Discount" />
        
        <button type="submit">Add Item</button>
      </form>

      {/* View Items List */}
      <h2>Existing Items</h2>
      <ul>
        {items.map(item => (
          <li key={item._id}>{item.name} - ${item.price} - {item.discount}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;