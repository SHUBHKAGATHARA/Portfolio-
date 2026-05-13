import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const TESTIMONIALS = [
  {
    name: 'Shyam Gadara',
    role: 'Business Owner',
    text: 'Outstanding work! The website exceeded our expectations. Professional, creative, and delivered on time. Highly recommended!',
    initials: 'SG',
    color: '#6C63FF',
    rating: 5,
  },
  {
    name: 'Prince Panara',
    role: 'Marketing Manager',
    text: 'Incredible attention to detail and stunning design. The project was completed flawlessly. Will definitely work together again!',
    initials: 'PP',
    color: '#00D4FF',
    rating: 5,
  },
  {
    name: 'Jeet Santoki',
    role: 'Startup Founder',
    text: 'Great communication, innovative solutions, and excellent results. A true professional who brings ideas to life perfectly.',
    initials: 'JS',
    color: '#FF6584',
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonials" className="testimonials-premium section-base" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity:0, y:30 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.6 }}
      >
        <span className="section-label">Kind Words</span>
        <h2 className="section-title-premium">
          What Clients <span className="gradient-text">Say</span>
        </h2>
      </motion.div>

      <div className="testimonials-grid-premium">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            className="testimonial-card-premium"
            style={{ '--t-color': t.color }}
            initial={{ opacity:0, y:50 }}
            animate={inView ? { opacity:1, y:0 } : {}}
            transition={{ delay: i * 0.15, type:'spring', stiffness:100 }}
            whileHover={{ y:-8, boxShadow:`0 20px 50px ${t.color}22` }}
          >
            {/* Top bar */}
            <div className="t-top-bar" style={{ background:`linear-gradient(90deg,${t.color},transparent)` }} />

            {/* Quote */}
            <div className="t-quote">"</div>

            {/* Stars */}
            <div className="t-stars">
              {Array(t.rating).fill(0).map((_,si) => (
                <FaStar key={si} style={{ color:'#FFD700' }} />
              ))}
            </div>

            <p className="t-text">{t.text}</p>

            {/* Author */}
            <div className="t-author">
              <div className="t-avatar" style={{ background:`linear-gradient(135deg,${t.color},${t.color}88)` }}>
                {t.initials}
              </div>
              <div>
                <strong className="t-name">{t.name}</strong>
                <span className="t-role">{t.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
