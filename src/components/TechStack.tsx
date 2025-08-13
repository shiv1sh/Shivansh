import React from 'react';
import '../styles/TechStack.css';
import { techStackData } from '../data/techStack';

const TechStack: React.FC = () => {
  return (
    <section id="tech-stack" className="tech-stack">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <div className="tech-categories">
          {Object.entries(techStackData).map(([category, technologies], index) => (
            <div key={index} className="tech-category">
              <h3 className="category-title">{category}</h3>
              <ul className="tech-list">
                {technologies.map((tech, techIndex) => (
                  <li key={techIndex} className="tech-item">
                    <span className="tech-name">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;