import React from 'react';
import { motion } from 'framer-motion';
import SocialIcons from '../components/SocialIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-800 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-4">
              [YOUR NAME HERE]
            </h3>
            <p className="text-gray-400 mb-4">
              Student developer building beautiful digital experiences with passion and creativity.
            </p>
            <SocialIcons />
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-gray-400 hover:text-neon-cyan transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Get In Touch</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a 
                  href="mailto:kagatharashubham9@gmail.com"
                  className="hover:text-white transition-colors duration-300"
                >
                  kagatharashubham9@gmail.com
                </a>
              </li>
              <li>
                <a 
                  href="tel:+918799380134"
                  className="hover:text-white transition-colors duration-300"
                >
                  Mobile: +91 8799380134
                </a>
              </li>
              <li className="text-gray-400">
                Dhrol, Dist. Jamnagar, Gujarat
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t border-gray-700 text-center"
        >
          <p className="text-gray-400">
            © {currentYear} <span className="text-white font-medium">[YOUR NAME HERE]</span>. 
            All rights reserved. Built with ❤️ using React & TailwindCSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
