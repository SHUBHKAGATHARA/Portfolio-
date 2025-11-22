import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';

const SocialIcons = ({ className = '' }) => {
  const socials = [
    { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://www.instagram.com/kagatharashubh_9/', label: 'Instagram' },
    { icon: FaTwitter, href: 'https://www.facebook.com/share/1DNNX1SCTE/', label: 'Facebook' },
  ];

  return (
    <div className={`flex gap-4 ${className}`}>
      {socials.map((social, index) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.2, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="text-2xl text-gray-400 hover:text-white transition-colors duration-300"
          aria-label={social.label}
        >
          <social.icon />
        </motion.a>
      ))}
    </div>
  );
};

export default SocialIcons;
