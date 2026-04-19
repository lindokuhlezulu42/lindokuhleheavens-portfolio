import React from 'react';
import { FaLaptopCode, FaClipboardList, FaGraduationCap, FaBriefcase, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../styles/components/_about.scss';

const About: React.FC = () => {
  const skills = ['Java', 'React', 'TypeScript', 'Node.js', 'SQL', 'MongoDB'];
  
  return (
    <section className="about-section" id="about">
      <div className="about-wrapper">
        {/* Header */}
        <div className="about-header">
          <span className="about-label"></span>
          <h2 className="about-heading">Get To Know Me</h2>
        </div>

        {/* All Content Centered */}
        <div className="about-content">
          {/* Bio Cards */}
          <div className="about-bio">
            <div className="bio-card">
              <div className="bio-icon">
                <FaLaptopCode />
              </div>
              <h3 className="bio-title">Who Am I?</h3>
              <p className="bio-text">
                 <span className="highlight"> I am a dedicated and ambitious Junior Software Developer with a solid foundation in Java, web development, and database technologies. Currently pursuing an Advanced Diploma in Computer Science, I have developed practical skills through academic projects and continuous self-learning. I am committed to growing as a developer and building a strong career in the tech industry.</span>
              </p>
              <p className="bio-text">
              </p>
            </div>

            <div className="bio-card">
              <div className="bio-icon">
                <FaCheckCircle />
              </div>
              <h3 className="bio-title">What Drives Me?</h3>
              <p className="bio-text">
                <span className="highlight">I am driven by a passion for solving real-world problems through code and continuously improving my skills. I enjoy turning ideas into practical solutions and collaborating on innovative projects. My goal is to contribute to impactful software that makes everyday life easier and more efficient, guided by the belief that technology can transform the world.</span>
              </p>
              <p className="bio-text">
                <span className="highlight"> My goal is to contribute to impactful software that makes everyday life easier and more efficient. I love transforming ideas into reality.</span>
              </p>
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="about-sidebar">
            {/* Quick Info */}
            <div className="sidebar-card info-card">
              <h3 className="sidebar-title">
                <FaClipboardList className="title-icon" />
                Quick Info
              </h3>
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">
                    <FaGraduationCap /> Education:
                  </span>
                  <span className="info-value">Diploma in Computer Science</span>
                </div>
                <div className="info-item">
                  <span className="info-label">
                    <FaBriefcase /> Experience:
                  </span>
                  <span className="info-value">Junior Full stack Developer</span>
                </div>
                <div className="info-item">
                  <span className="info-label">
                    <FaMapMarkerAlt /> Location:
                  </span>
                  <span className="info-value">Available Anywhere in South Africa</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status:</span>
                  <span className="info-value status-open">Open to Work</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="sidebar-card cta-card">
              <h3 className="cta-title">Let's Work Together</h3>
              <p className="cta-text">Interested in collaborating? Let's create something amazing!</p>
              <Link to="/contact" className="cta-button">
                <span>Get In Touch</span>
                <span className="button-arrow"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;