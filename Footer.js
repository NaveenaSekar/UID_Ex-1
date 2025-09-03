import React from 'react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <span className="footer-copyright">© {new Date().getFullYear()} Trendy Cloth Shop</span>
      
    </div>
  </footer>
);

export default Footer; 