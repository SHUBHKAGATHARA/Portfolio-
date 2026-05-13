import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    // Simulate send
    setTimeout(() => setSent(true), 600);
  };

  const CONTACTS = [
    { Icon: FaEnvelope,     label: 'Email',    value: 'kagatharashubham9@gmail.com', href: 'mailto:kagatharashubham9@gmail.com', color: '#6C63FF' },
    { Icon: FaPhone,        label: 'Phone',    value: '+91 8799380134',             href: 'tel:+918799380134',                  color: '#00D4FF' },
    { Icon: FaMapMarkerAlt, label: 'Location', value: 'Dhrol, Gujarat, India',      href: '#',                                  color: '#FF6584' },
    { Icon: FaWhatsapp,     label: 'WhatsApp', value: 'Chat on WhatsApp',           href: 'https://wa.me/918799380134?text=Hi%20Shubham', color: '#25D366' },
    { Icon: FaLinkedin,     label: 'LinkedIn', value: 'Connect with me',            href: 'https://linkedin.com',               color: '#0077B5' },
  ];

  return (
    <section id="contact" className="contact-premium section-base" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity:0, y:30 }}
        animate={inView ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.6 }}
      >
        <span className="section-label">Let's Talk</span>
        <h2 className="section-title-premium">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="section-desc">Have a project in mind or want to collaborate? I'd love to hear from you.</p>
      </motion.div>

      <div className="contact-layout">
        {/* Left — contact cards */}
        <motion.div
          className="contact-cards"
          initial={{ opacity:0, x:-40 }}
          animate={inView ? { opacity:1, x:0 } : {}}
          transition={{ delay:0.2 }}
        >
          {CONTACTS.map(({ Icon, label, value, href, color }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="contact-card-premium"
              style={{ '--c-color': color }}
              whileHover={{ x:6, borderColor:`${color}66` }}
            >
              <div className="contact-icon-wrap" style={{ background:`${color}18`, color }}>
                <Icon />
              </div>
              <div>
                <strong className="c-label">{label}</strong>
                <span className="c-value">{value}</span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Right — form */}
        <motion.div
          className="contact-form-wrap"
          initial={{ opacity:0, x:40 }}
          animate={inView ? { opacity:1, x:0 } : {}}
          transition={{ delay:0.3 }}
        >
          {sent ? (
            <motion.div
              className="form-success"
              initial={{ scale:0.8, opacity:0 }}
              animate={{ scale:1, opacity:1 }}
            >
              <span className="success-icon">✅</span>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. I'll reply within 24 hours.</p>
            </motion.div>
          ) : (
            <form className="premium-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input name="name" placeholder="Shyam Gadara" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input name="email" type="email" placeholder="email@example.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input name="subject" placeholder="Project Inquiry" value={form.subject} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows="5" placeholder="Tell me about your project..." value={form.message} onChange={handleChange} required />
              </div>
              <motion.button
                type="submit"
                className="btn-glow form-submit"
                whileHover={{ scale:1.03, boxShadow:'0 0 28px rgba(108,99,255,0.5)' }}
                whileTap={{ scale:0.97 }}
              >
                Send Message →
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
