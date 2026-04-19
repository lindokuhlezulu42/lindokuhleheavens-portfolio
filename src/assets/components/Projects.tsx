import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/components/_projects.scss';

// ─────────────────────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────────────────────
const Icons = {
  ExternalLink: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
  ),
  Code: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Github: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  Star: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// ─────────────────────────────────────────────────────────────
// PROJECT DATA
// ─────────────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "e_libraryLog",
    subtitle: "Digital Library Management",
    description: "A comprehensive full-stack system for managing books, users, and lending operations with an intuitive interface.",
    tags: ["React", "Node.js", "Java", "SASS"],
    github: "https://github.com/iceptutemalahleni/library-Frontend",
    year: "2025",
    status: "completed"
  },
  {
    id: 2,
    title: "SiteVisit",
    subtitle: "Smart Field Operations",
    description: "Field operations platform for managing site visits, reporting, and team coordination in real-time.",
    tags: ["In Development", "Field Ops", "Smart Tools"],
    github: "https://github.com/vhutheluresources-rgb/sitevisit-Smart-field-operations",
    year: "2026",
    status: "in-progress"
  }
];

// ─────────────────────────────────────────────────────────────
// FEATURED PROJECT DATA
// ─────────────────────────────────────────────────────────────
const featuredProject = {
  id: 0,
  title: "JobForge",
  subtitle: "AI-Powered Career Platform",
  tagline: "Bridging talent and opportunity with AI",
  description: "A full-stack platform that uses AI to optimize CVs, practice interviews, and match candidates with recruiters using Google's Gemini API.",
  highlights: [
    "AI CV Optimization",
    "Interview Simulator", 
    "Smart Matching",
    "Recruiter Dashboard"
  ],
  stats: [
    { value: "9.6%", label: "Graduate Unemployment" },
    { value: "44%+", label: "Youth Unemployment" },
    { value: "75%", label: "CVs Rejected by ATS" }
  ],
  tech: ["React", "Node.js", "Google Gemini API", "PostgreSQL"],
  link: "https://ai.studio/apps/d7c34af4-5599-4bdc-a1c1-ec8c5c9fd929",
  year: "2026",
  featured: true
};

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────
interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  github?: string;
  link?: string;
  year: string;
  status: 'completed' | 'in-progress';
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

// ─────────────────────────────────────────────────────────────
// PROJECT CARD COMPONENT
// ─────────────────────────────────────────────────────────────
const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.article
      variants={cardVariants}
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="card-content">
        <div className="card-header">
          <span className="project-year">{project.year}</span>
          <span className={`project-status project-status--${project.status}`}>
            {project.status === 'completed' ? 'Completed' : 'In Progress'}
          </span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="card-actions">
          {project.github && (
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="action-button action-button--primary"
            >
              <Icons.Github />
              <span>View Code</span>
            </a>
          )}
          {project.link && (
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="action-button action-button--secondary"
            >
              <span>Live Demo</span>
              <Icons.ExternalLink />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

// ─────────────────────────────────────────────────────────────
// FEATURED PROJECT COMPONENT
// ─────────────────────────────────────────────────────────────
const FeaturedProject: React.FC = () => {
  return (
    <motion.article
      variants={cardVariants}
      className="featured-project"
    >
      <div className="featured-badge">
        <Icons.Star />
        <span>Featured Project</span>
      </div>

      <div className="featured-content">
        <div className="featured-header">
          <div className="featured-meta">
            <span className="project-year">{featuredProject.year}</span>
            <span className="project-status project-status--featured">Featured</span>
          </div>
          <h2 className="featured-title">{featuredProject.title}</h2>
          <p className="featured-subtitle">{featuredProject.subtitle}</p>
          <p className="featured-tagline">{featuredProject.tagline}</p>
        </div>

        <div className="featured-grid">
          <div className="featured-description">
            <p>{featuredProject.description}</p>
          </div>

          <div className="featured-stats">
            {featuredProject.stats.map((stat, index) => (
              <div key={index} className="stat-box">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="featured-highlights">
          <h4 className="highlights-title">Key Features</h4>
          <div className="highlights-list">
            {featuredProject.highlights.map((highlight) => (
              <div key={highlight} className="highlight-item">
                <span className="highlight-dot"></span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="featured-tech">
          <span className="tech-label">Technologies:</span>
          <div className="tech-list">
            {featuredProject.tech.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>

        <div className="featured-cta">
          <motion.a
            href={featuredProject.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="cta-button"
          >
            <Icons.Code />
            <span>View Prototype</span>
            <Icons.ExternalLink />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
};

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────
const Projects: React.FC = () => {
  return (
    <section className="projects-page">
      <div className="projects-wrapper">
        
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="page-header"
        >
          <div className="header-content">
            <h1 className="page-title">My Projects</h1>
            <p className="page-description">
              Showcasing my work in software development, from concept to deployment.
            </p>
          </div>
        </motion.header>

        {/* Featured Project */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="featured-section"
        >
          <FeaturedProject />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="projects-list"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="page-footer"
        >
          <Link to="/" className="back-button">
            <Icons.ArrowLeft />
            <span>Back to Home</span>
          </Link>
        </motion.footer>

      </div>
    </section>
  );
};

export default Projects;