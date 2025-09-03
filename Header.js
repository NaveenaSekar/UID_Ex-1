import React from 'react';
import './Header.css';

const Header = () => (
  <header className="header">
    <div className="logo-nav">
      <span className="logo" style={{fontWeight: 'bold', fontSize: '1.7rem', color: '#61dafb'}}>Trendy Cloth Shop</span>
      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#collection">Collection</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>
);

export default Header; 