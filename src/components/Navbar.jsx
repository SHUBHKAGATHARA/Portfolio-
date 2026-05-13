import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home',         id: 'home' },
  { label: 'About',        id: 'about' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact',      id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active,   setActive]     = useState('home');
  const [open,     setOpen]       = useState(false);
  const [progress, setProgress]   = useState(0);

  /* scroll progress + shrink */
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 40);
      setProgress((top / total) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* active section tracker */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      {/* Progress bar */}
      <div className="nav-progress" style={{ width: `${progress}%` }} />

      <motion.nav
        className={`premium-navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <div className="nav-inner">
          <div style={{ width: '40px' }} /> {/* Spacer if needed, or just remove */}

          {/* Desktop links */}
          <ul className="nav-links-desktop">
            {NAV_LINKS.map(({ label, id }) => (
              <li key={id}>
                <button
                  className={`nav-link ${active === id ? 'active' : ''}`}
                  onClick={() => scrollTo(id)}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      className="nav-link-underline"
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.a
            href="/resume.jpg"
            target="_blank"
            className="nav-cta"
            whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(108,99,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
          >
            Resume ↗
          </motion.a>

          {/* Hamburger */}
          <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className={open ? 'ham-line open-1' : 'ham-line'} />
            <span className={open ? 'ham-line open-2' : 'ham-line'} />
            <span className={open ? 'ham-line open-3' : 'ham-line'} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <ul>
              {NAV_LINKS.map(({ label, id }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    className={`drawer-link ${active === id ? 'active' : ''}`}
                    onClick={() => scrollTo(id)}
                  >
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
