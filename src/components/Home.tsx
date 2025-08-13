import React from 'react';
import '../styles/Home.css';

const Home: React.FC = () => {
  return (
    <section id="home" className="home">
      <div className="container home-container">
        <div className="home-content">
          <h1 className="slide-up" style={{ animationDelay: '0.2s' }}>Shivansh Chandravanshi</h1>
          <h2 className="slide-up" style={{ animationDelay: '0.4s' }}>Software Developer</h2>
          <p className="slide-up" style={{ animationDelay: '0.6s' }}>
            Building elegant solutions to complex problems through clean, efficient code.
          </p>
          <div className="cta-container slide-up" style={{ animationDelay: '0.8s' }}>
            <a href="#experience" className="cta-button">View My Work</a>
            {/* <a href="#chat" className="cta-button cta-secondary">Let's Chat</a> */}
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
};

export default Home;