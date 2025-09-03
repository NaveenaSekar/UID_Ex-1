import React from 'react';
import './List.css';

const products = [
  {
    name: 'Classic Denim Jacket',
    description: 'A timeless denim jacket for all seasons. Comfortable, durable, and always in style.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Summer Floral Dress',
    description: 'Lightweight and breezy floral dress, perfect for summer outings and casual wear.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Casual Dress',
    description: 'A versatile casual dress suitable for any occasion, offering comfort and style for everyone.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80',
  },
];

const List = () => (
  <section className="list-section">
    <h2>Our Clothing Collection</h2>
    <div className="product-list">
      {products.map((item, idx) => (
        <div className="product-card" key={idx}>
          <img src={item.image} alt={item.name} className="product-img" />
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default List; 