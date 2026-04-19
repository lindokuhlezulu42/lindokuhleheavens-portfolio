import React from 'react';
import '../styles/components/_hero.scss';

const Hero: React.FC = () => {
  return (
    <div className="hero-section">
      {/* Background Image Overlay */}
      <div className="hero-overlay"></div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <span className=""></span>
          <div className="logo-text">
            <span className="logo-name">Turning ideas into functional software applications.</span>
            <span className="logo-title"></span>
          </div>
        </div>
        <ul className="nav-links">
          <li><a href="#">HOME</a></li>
           <li><a href="/about">ABOUT</a></li>
          <li><a href="/skills">SKILLS</a></li>
          <li><a href="/projects">PROJECTS</a></li>
          <li><a href="/contact">CONTACT</a></li>
        </ul>
      </nav>

      {/* Main Content */}
      <div className="hero-content">
        {/* Profile Picture */}
        <img 
          src="profile.jpg" 
          alt="Lindokuhle Precious Zulu" 
          className="hero-avatar" 
        />
        
        {/* ✅ REMOVED: Vertical line div */}
        
        <div className="text-content">
          <h1>HEY, IM PRECIOUS ZULU</h1>
          <p>
            I am a junior software developer with a focus on building modern, responsive websites and web applications. I enjoy turning ideas into functional digital products using clean and efficient code. I am passionate about frontend development and continuously improving my skills through real-world projects and learning.
          </p>
        </div>
        
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-yellow">
            Let's Work Together
            <span className="arrow-icon"></span> 
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;