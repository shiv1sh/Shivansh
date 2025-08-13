import React, { useState } from 'react';
import '../styles/Learning.css';
import { learningData } from '../data/learning';

const Learning: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="learning" className="learning">
      <div className="container">
        <h2 className="section-title">Currently Learning</h2>
        <div className="learning-grid">
          {learningData.map((item, index) => (
            <div 
              key={index} 
              className={`learning-card ${expandedId === index ? 'expanded' : ''}`}
              onClick={() => toggleExpand(index)}
            >
              <div className="learning-header">
                <h3 className="learning-title">{item.title}</h3>
                <div className="expand-icon">
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="learning-content">
                <p className="learning-description">{item.description}</p>
                {item.goals && (
                  <div className="learning-goals">
                    <h4>Learning Goals:</h4>
                    <ul>
                      {item.goals.map((goal, goalIndex) => (
                        <li key={goalIndex}>{goal}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.resources && (
                  <div className="learning-resources">
                    <h4>Resources:</h4>
                    <ul>
                      {item.resources.map((resource, resourceIndex) => (
                        <li key={resourceIndex}>
                          {resource.url ? (
                            <a href={resource.url} target="_blank" rel="noopener noreferrer">
                              {resource.name}
                            </a>
                          ) : (
                            resource.name
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Learning;