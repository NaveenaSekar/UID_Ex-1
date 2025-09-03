import React, { useState } from 'react';
import './Content.css';

const shopLogo = 'https://cdn-icons-png.flaticon.com/512/3144/3144456.png'; // Shopping bags logo

const Content = () => {
  const [clicked, setClicked] = useState(false);
  return (
    <section className="content">
      <h1>Welcome to Trendy Cloth Shop</h1>
      <p>Discover the latest fashion trends and shop for stylish clothing for all occasions. Our React-powered web app brings you a seamless shopping experience with dynamic product listings and interactive features. Browse our exclusive collection below!</p>
      <div className="logo-btn-row">
        <img src={shopLogo} alt="Shopping Bags Logo" className="content-img" style={{marginBottom: 0, width: 80, height: 80}} />
        <button className="content-btn" style={{marginLeft: '2rem'}} onClick={() => setClicked(!clicked)}>
          {clicked ? 'Thanks for visiting our shop!' : 'Shop Now!'}
        </button>
      </div>
    </section>
  );
};

export default Content;