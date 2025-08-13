import React from 'react';
import '../styles/Experience.css';
import { experienceData } from '../data/experience';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experienceData.map((experience, index) => (
            <div 
              key={index} 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-content">
                <div className="timeline-date">{experience.period}</div>
                <h3 className="timeline-title">{experience.position}</h3>
                <div className="timeline-company">{experience.company}</div>
                <p className="timeline-description">{experience.description}</p>
                {experience.skills && (
                  <div className="timeline-skills">
                    {experience.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="timeline-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Experience;