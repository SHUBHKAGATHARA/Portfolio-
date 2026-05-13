import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaArrowDown } from 'react-icons/fa';

const ROLES = ['Full Stack Developer', 'React Developer', 'UI/UX Enthusiast', 'Problem Solver'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  /* Typing effect */
  useEffect(() => {
    const role = ROLES[roleIdx];
    let timeout;
    if (!deleting && displayed.length < role.length) {
      timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === role.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length - 1)), 40);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);



  const socials = [
    { icon: FaGithub,    href: 'https://github.com/SHUBHKAGATHARA',                label: 'GitHub' },
    { icon: FaLinkedin,  href: 'https://linkedin.com',                              label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://www.instagram.com/kagatharashubh_9/',       label: 'Instagram' },
    { icon: FaFacebook,  href: 'https://www.facebook.com/share/1DNNX1SCTE/',        label: 'Facebook' },
  ];

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-premium">
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Floating grid lines */}
      <div className="hero-grid" />

      <div className="hero-content-premium">
        {/* Badge */}
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="badge-dot" />
          Available for Freelance &amp; Internships
        </motion.div>

        {/* Name */}
        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 80 }}
        >
          Shubham<br />
          <span className="gradient-text">Kagathara</span>
        </motion.h1>

        {/* Typing role */}
        <motion.p
          className="hero-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {displayed}
          <span className="cursor-blink">|</span>
        </motion.p>

        {/* Description */}
        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Student developer from Dhrol, Gujarat — crafting beautiful,
          fast &amp; functional web experiences with modern technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero-btns"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          <motion.button
            className="btn-glow"
            onClick={() => scrollTo('projects')}
            whileHover={{ scale: 1.06, boxShadow: '0 0 32px rgba(108,99,255,0.6)' }}
            whileTap={{ scale: 0.96 }}
          >
            View Projects →
          </motion.button>
          <motion.button
            className="btn-outline-premium"
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            Hire Me
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
        >
          {socials.map(({ icon: Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="social-btn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + i * 0.1 }}
              whileHover={{ y: -4, scale: 1.15 }}
            >
              <Icon />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          className="scroll-indicator"
          onClick={() => scrollTo('about')}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          aria-label="Scroll down"
        >
          <FaArrowDown />
        </motion.button>
      </div>
    </section>
  );
}
