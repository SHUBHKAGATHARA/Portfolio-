import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook, FaHeart } from 'react-icons/fa';

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-top">

        <nav className="footer-links-row">
          {['home','about','projects','skills','testimonials','contact'].map(id => (
            <a key={id} href={`#${id}`} onClick={e=>{e.preventDefault();scrollTo(id);}}>
              {id.charAt(0).toUpperCase()+id.slice(1)}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          {[
            { Icon: FaGithub,    href: 'https://github.com/SHUBHKAGATHARA' },
            { Icon: FaLinkedin,  href: 'https://linkedin.com' },
            { Icon: FaInstagram, href: 'https://www.instagram.com/kagatharashubh_9/' },
            { Icon: FaFacebook,  href: 'https://www.facebook.com/share/1DNNX1SCTE/' },
          ].map(({ Icon, href }, i) => (
            <motion.a
              key={i} href={href} target="_blank" rel="noopener noreferrer"
              className="footer-social-btn"
              whileHover={{ y: -3 }}
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Shubham Kagathara — Built with{' '}
        <FaHeart style={{ display:'inline', color:'#FF6584', verticalAlign:'middle' }} />{' '}
        using React &amp; Framer Motion
      </p>
    </footer>
  );
}
