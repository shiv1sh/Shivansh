import React from 'react';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <p className="copyright">&copy; {currentYear} Shivansh Chandravanshi. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="mailto:shivkasht2001@gmail.com">Email</a>
            <a href="https://github.com/shiv1sh" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/shivansh-chandravanshi-7b4027238" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;