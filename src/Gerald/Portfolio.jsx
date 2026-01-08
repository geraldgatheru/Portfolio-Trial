import React, { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('skills');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle form submission
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  // Sample data - would typically come from a database or API
  const skills = {
    technical: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React.js', level: 80 },
      { name: 'Network Fundamentals', level: 95 },
      { name: 'Cybersecurity Basics', level: 85 },
      { name: 'Python', level: 75 }
    ],
    business: [
      { name: 'Business Strategy', level: 85 },
      { name: 'Financial Analysis', level: 80 },
      { name: 'Marketing', level: 75 },
      { name: 'Project Management', level: 90 },
      { name: 'Data Analysis', level: 85 },
      { name: 'Leadership', level: 90 }
    ]
  };

  const certifications = [
    {
      title: 'Cisco CCNA',
      issuer: 'Cisco',
      date: '2023',
      description: 'Certified in networking fundamentals, IP connectivity, and network access.'
    },
    {
      title: 'Cisco CyberOps Associate',
      issuer: 'Cisco',
      date: '2022',
      description: 'Certified in security monitoring, host-based analysis, and network intrusion analysis.'
    },
    {
      title: 'IT Essentials',
      issuer: 'Cisco',
      date: '2021',
      description: 'Certified in computer hardware and software, operating systems, and basic troubleshooting.'
    }
  ];

  const projects = [
    {
      title: 'Network Security Analysis',
      description: 'Developed a comprehensive security assessment for a medium-sized business network.',
      technologies: ['Cisco Packet Tracer', 'Wireshark', 'Python']
    },
    {
      title: 'E-commerce Business Plan',
      description: 'Created a full business plan for an online retail startup, including financial projections.',
      technologies: ['Excel', 'Word', 'Market Analysis']
    },
    {
      title: 'Inventory Management System',
      description: 'Designed and implemented a web-based inventory management solution.',
      technologies: ['React.js', 'Node.js', 'MongoDB']
    }
  ];

  return (
    <div className="portfolio">
      {/* Header Section */}
      <header className="header">
        <div className="container">
          <h1>Gerald Gatheru Ndung'u</h1>
          <p>Business and Information Technology Student</p>
          <nav>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#certifications">Certifications</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Bridging Business Strategy with Technical Expertise</h2>
            <p>Dual-focused student specializing in business administration and information technology with Cisco certifications</p>
            <button className="cta-button" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I am a dedicated student pursuing a dual-focused education in Business Administration and Information Technology. 
                My passion lies at the intersection of these two fields, where technical solutions meet business objectives.
              </p>
              <p>
                With several Cisco certifications under my belt, I have developed a strong foundation in networking, cybersecurity, 
                and IT infrastructure. Combined with my business education, I can effectively translate technical capabilities 
                into strategic advantages for organizations.
              </p>
              <p>
                I am seeking opportunities where I can apply my unique skill set to solve complex business problems 
                through technology-driven solutions.
              </p>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>Your Photo Here</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2>Skills & Expertise</h2>
          <div className="tabs">
            <button 
              className={activeTab === 'skills' ? 'tab active' : 'tab'} 
              onClick={() => setActiveTab('skills')}
            >
              Technical Skills
            </button>
            <button 
              className={activeTab === 'business' ? 'tab active' : 'tab'} 
              onClick={() => setActiveTab('business')}
            >
              Business Skills
            </button>
          </div>
          
          <div className="skills-container">
            {activeTab === 'skills' && (
              <div className="skills-grid">
                {skills.technical.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'business' && (
              <div className="skills-grid">
                {skills.business.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="certifications">
        <div className="container">
          <h2>Cisco Certifications</h2>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-description">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Feel free to reach out for opportunities, collaborations, or just to say hello!</p>
              <div className="contact-details">
                <p><strong>Email:</strong> alex.johnson@example.com</p>
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Location:</strong> Boston, MA</p>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">GitHub</a>
                <a href="#" className="social-link">Twitter</a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Alex Johnson. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;