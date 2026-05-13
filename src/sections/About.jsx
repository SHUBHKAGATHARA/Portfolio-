import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.4,0,0.2,1] } },
});

const STATS = [
  { value: 9,  suffix: '+', label: 'Projects Built' },
  { value: 3,  suffix: '+', label: 'Happy Clients' },
  { value: 1,  suffix: '+', label: 'Years Experience' },
  { value: 12, suffix: '+', label: 'Technologies' },
];

const INFO = [
  { emoji: '🎓', title: 'Education',   desc: 'Pursuing Graduation (2027)' },
  { emoji: '📍', title: 'Location',    desc: 'Dhrol, Gujarat, India' },
  { emoji: '📧', title: 'Email',       desc: 'kagatharashubham9@gmail.com' },
  { emoji: '📱', title: 'Phone',       desc: '+91 8799380134' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="about-premium section-base" ref={ref}>
      {/* Header */}
      <motion.div
        className="section-header"
        variants={fadeUp(0)}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <span className="section-label">Who I Am</span>
        <h2 className="section-title-premium">About <span className="gradient-text">Me</span></h2>
      </motion.div>

      <div className="about-grid-premium">
        {/* Left — profile */}
        <motion.div
          className="about-left"
          variants={fadeUp(0.15)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className="profile-frame">
            <div className="profile-img-wrap">
              <img src="/images/profile.jpg" alt="Shubham Kagathara" className="profile-img" />
            </div>
            <div className="profile-ring ring-1" />
            <div className="profile-ring ring-2" />
            {/* floating badge */}
            <motion.div
              className="profile-badge"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              💻 Open to work
            </motion.div>
          </div>
        </motion.div>

        {/* Right — info */}
        <motion.div
          className="about-right"
          variants={fadeUp(0.25)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <p className="about-bio">
            Hi, I'm <strong className="gradient-text">Shubham Kagathara</strong>, a passionate
            student developer from Dhrol, Gujarat. I love transforming ideas into elegant,
            functional digital experiences — from landing pages to full-stack web apps.
          </p>
          <p className="about-bio" style={{ marginTop: '1rem' }}>
            I specialize in <strong>React</strong>, <strong>Node.js</strong>, and modern
            UI/UX design. Every project I build is crafted with attention to detail,
            clean code, and a focus on user experience.
          </p>

          {/* Info cards */}
          <div className="about-info-grid">
            {INFO.map(({ emoji, title, desc }) => (
              <motion.div
                key={title}
                className="about-info-card"
                whileHover={{ y: -4, borderColor: 'rgba(108,99,255,0.5)' }}
              >
                <span className="info-emoji">{emoji}</span>
                <div className="info-text">
                  <strong>{title}</strong>
                  <span>{desc}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="/resume.jpg"
            target="_blank"
            className="btn-glow about-resume-btn"
            whileHover={{ scale: 1.05, boxShadow: '0 0 28px rgba(108,99,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
          >
            Download Resume ↓
          </motion.a>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        className="stats-row"
        variants={fadeUp(0.4)}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {STATS.map(({ value, suffix, label }) => (
          <div key={label} className="stat-card-premium">
            <span className="stat-number gradient-text">{value}{suffix}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
