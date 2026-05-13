import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const PROJECTS = [
  {
    title: 'Hustle For Muscle',
    desc: 'A comprehensive gym & fitness website with modern design and interactive features for fitness enthusiasts.',
    tech: ['React', 'CSS', 'JavaScript'],
    live: 'https://hustle-for-muscle-by-shubham-kagathara.vercel.app/',
    github: 'https://github.com/SHUBHKAGATHARA/HustleForMuscle',
    emoji: '💪',
    color: '#FF6584',
    cat: 'Web',
  },
  {
    title: 'Salon Website',
    desc: 'Modern and elegant salon website with booking features and showcase of services for beauty professionals.',
    tech: ['React', 'CSS', 'JavaScript'],
    live: 'https://salon-site-by-shubham-kagathara.vercel.app/',
    github: 'https://github.com/SHUBHKAGATHARA/SalonSite',
    emoji: '✂️',
    color: '#6C63FF',
    cat: 'Web',
  },
  {
    title: 'Advocate Website',
    desc: 'Professional law firm website with clean design, case studies, and contact features for legal services.',
    tech: ['React', 'CSS', 'JavaScript'],
    live: 'https://kbkagathara-advocate.vercel.app/',
    github: 'https://github.com/SHUBHKAGATHARA/Advocate-Site',
    emoji: '⚖️',
    color: '#00D4FF',
    cat: 'Web',
  },
  {
    title: 'LearnX Institute',
    desc: 'Educational platform website with course listings, enrollment features, and modern learning management interface.',
    tech: ['React', 'CSS', 'JavaScript'],
    live: 'https://rameshwaragrodhrol.vercel.app/',
    github: 'https://github.com/SHUBHKAGATHARA/LearnX-Institute',
    emoji: '📚',
    color: '#43E97B',
    cat: 'Web',
  },
];

const CATS = ['All', 'Web'];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === active);

  return (
    <section id="projects" className="projects-premium section-base" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity:0, y:30 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.6 }}
      >
        <span className="section-label">What I've Built</span>
        <h2 className="section-title-premium">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </motion.div>

      {/* Category filter */}
      <motion.div
        className="skill-filters"
        initial={{ opacity:0 }}
        animate={inView ? { opacity:1 } : {}}
        transition={{ delay:0.2 }}
      >
        {CATS.map(c => (
          <button key={c} className={`filter-btn ${active===c?'active':''}`} onClick={()=>setActive(c)}>
            {c}
          </button>
        ))}
      </motion.div>

      {/* Grid */}
      <motion.div className="projects-grid-premium" layout>
        <AnimatePresence>
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              className="project-card-premium"
              style={{ '--proj-color': p.color }}
              layout
              initial={{ opacity:0, y:40 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, scale:0.9 }}
              transition={{ delay: i * 0.1, type:'spring', stiffness:150 }}
              whileHover={{ y:-8 }}
            >
              {/* Card top gradient banner */}
              <div className="proj-banner" style={{ background: `linear-gradient(135deg, ${p.color}33, ${p.color}11)` }}>
                <span className="proj-emoji">{p.emoji}</span>
                <div className="proj-glow" style={{ background: p.color }} />
              </div>

              <div className="proj-body">
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>

                {/* Tech stack */}
                <div className="proj-tech">
                  {p.tech.map(t => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="proj-links">
                  <motion.a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-link-btn"
                    style={{ background: `${p.color}22`, borderColor: `${p.color}66`, color: p.color }}
                    whileHover={{ scale:1.05, background:`${p.color}33` }}
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </motion.a>
                  <motion.a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-link-btn ghost"
                    whileHover={{ scale:1.05 }}
                  >
                    <FaGithub /> GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
