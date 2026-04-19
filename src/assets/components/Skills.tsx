import React from 'react';
import { Link } from 'react-router-dom'; // 👈 Import Link
import {
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaMobileAlt,
  FaDatabase,
  FaArrowLeft
} from 'react-icons/fa';

import '../styles/components/_skills.scss';

const skills = [
  { name: 'Kotlin', icon: FaMobileAlt },
  { name: 'JavaScript', icon: FaJs },
  { name: 'TypeScript', icon: FaJs },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'Sass', icon: FaCss3Alt },
  { name: 'React', icon: FaReact },
  { name: 'React Native', icon: FaMobileAlt },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Java', icon: FaJava },
  { name: 'PL/SQL', icon: FaDatabase },
  { name: 'SQL', icon: FaDatabase },
];

const Skills: React.FC = () => {
  return (
    <section className="skills-section style-glass">
      <h2 className="skills-heading">Technical Skills</h2>

      <p className="skills-description">
        These are the technologies and tools I use to build modern, responsive, and efficient software solutions. I focus on writing clean code, creating smooth user experiences, and continuously improving my development skills through practical projects.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div className="skill-card" key={skill.name}>
              <div className="icon-wrapper">
                <Icon className="skill-icon" />
              </div>
              <span className="skill-name">{skill.name}</span>
            </div>
          );
        })}
      </div>

      {/* Back to Home Button - Using Link */}
      <div className="back-button-container">
        <Link to="/" className="back-home-btn">
          <FaArrowLeft className="btn-icon" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
};

export default Skills;