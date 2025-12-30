import React from 'react';
import './App.css';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';
import { useEffect, useState } from 'react';

function App() {
  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, []);
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollProgress = document.getElementById('scroll-progress');
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercentage = (scrollTop / scrollHeight) * 100;
      if (scrollProgress) {
        scrollProgress.style.width = scrollPercentage + '%';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" id="scroll-progress"></div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Shubham Kagathara</h1>
          <ul className="nav-menu">
            <li onClick={() => scrollToSection('home')}>Home</li>
            <li onClick={() => scrollToSection('about')}>About</li>
            <li onClick={() => scrollToSection('projects')}>Projects</li>
            <li onClick={() => scrollToSection('skills')}>Skills</li>
            <li onClick={() => scrollToSection('contact')}>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="greeting">Hello, I'm</p>
          <h1 className="hero-title">Shubham Kagathara</h1>
          <p className="hero-subtitle">Developer • Designer • Creator</p>
          <p className="hero-description">
            Student developer building beautiful digital experiences with passion and creativity
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('projects')}>View Projects</button>
            <button className="btn-secondary" onClick={() => scrollToSection('contact')}>Contact Me</button>
          </div>
          <div className="social-links">
            <a href="https://github.com/SHUBHKAGATHARA" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/kagatharashubh_9/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/share/1DNNX1SCTE/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaFacebook />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about reveal">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-simple">
            <div className="profile-section">
              <div className="profile-image-simple">
                <img src="/images/profile.jpg" alt="Shubham Kagathara" />
              </div>
            </div>

            <div className="about-intro">
              <p className="intro-text">
                Hi! I'm <span className="highlight">Shubham Kagathara</span>, a passionate student developer
                from Dhrol, Gujarat. I love creating beautiful and functional web experiences.
              </p>
            </div>

            <div className="quick-info">
              <div className="info-box">
                <span className="info-emoji">🎓</span>
                <div>
                  <h4>Education</h4>
                  <p>Pursuing Graduation (2027)</p>
                </div>
              </div>
              <div className="info-box">
                <span className="info-emoji">💼</span>
                <div>
                  <h4>Experience</h4>
                  <p>1+ Year in Development</p>
                </div>
              </div>
              <div className="info-box">
                <span className="info-emoji">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>kagatharashubham9@gmail.com</p>
                </div>
              </div>
              <div className="info-box">
                <span className="info-emoji">📱</span>
                <div>
                  <h4>Phone</h4>
                  <p>+91 8799380134</p>
                </div>
              </div>
            </div>

            <div className="stats-simple">
              <div className="stat">
                <h3>9+</h3>
                <p>Projects</p>
              </div>
              <div className="stat">
                <h3>3+</h3>
                <p>Clients</p>
              </div>
              <div className="stat">
                <h3>1+</h3>
                <p>Years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects reveal">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">Hustle For Muscle</div>
            <h3>Hustle For Muscle</h3>
            <p>A comprehensive gym and fitness website with modern design and interactive features for fitness enthusiasts.</p>
            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a href="https://hustle-for-muscle-by-shubham-kagathara.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
              <a href="https://github.com/SHUBHKAGATHARA/HustleForMuscle" target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">Salon Website</div>
            <h3>Salon Website</h3>
            <p>Modern and elegant salon website with booking features and showcase of services for beauty professionals.</p>
            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a href="https://salon-site-by-shubham-kagathara.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
              <a href="https://github.com/SHUBHKAGATHARA/SalonSite" target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">Advocate Site</div>
            <h3>Advocate Website</h3>
            <p>Professional law firm website with clean design, case studies, and contact features for legal services.</p>
            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a href="https://kbkagathara-advocate.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
              <a href="https://github.com/SHUBHKAGATHARA/Advocate-Site" target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">LearnX Institute</div>
            <h3>LearnX Institute</h3>
            <p>Educational platform website with course listings, enrollment features, and modern learning management interface.</p>
            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
            <div className="project-links">
              <a href="https://rameshwaragrodhrol.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
              <a href="https://github.com/SHUBHKAGATHARA/LearnX-Institute" target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills reveal">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            {[
              { name: 'React', level: 95 },
              { name: 'JavaScript', level: 95 },
              { name: 'HTML/CSS', level: 98 },
              { name: 'Tailwind CSS', level: 92 }
            ].map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            {[
              { name: 'Node.js', level: 90 },
              { name: 'Python', level: 85 },
              { name: 'MongoDB', level: 87 },
              { name: 'Firebase', level: 88 }
            ].map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials reveal">
        <h2 className="section-title">What Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">
              Outstanding work! The website exceeded our expectations. Professional,
              creative, and delivered on time. Highly recommended!
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">JS</div>
              <div>
                <h4>John Smith</h4>
                <p>Business Owner</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">
              Incredible attention to detail and stunning design. The project was
              completed flawlessly. Will definitely work together again!
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">SP</div>
              <div>
                <h4>Sarah Parker</h4>
                <p>Marketing Manager</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">
              Great communication, innovative solutions, and excellent results.
              A true professional who brings ideas to life perfectly.
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">MJ</div>
              <div>
                <h4>Michael Johnson</h4>
                <p>Startup Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact reveal">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <h3>📧 Email</h3>
              <a href="mailto:kagatharashubham9@gmail.com">kagatharashubham9@gmail.com</a>
            </div>
            <div className="contact-card">
              <h3>📱 Mobile</h3>
              <a href="tel:+918799380134">+91 8799380134</a>
            </div>
            <div className="contact-card">
              <h3>📍 Location</h3>
              <p>Dhrol, Dist. Jamnagar, Gujarat</p>
            </div>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Shubham Kagathara. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/SHUBHKAGATHARA" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/kagatharashubh_9/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/share/1DNNX1SCTE/" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
