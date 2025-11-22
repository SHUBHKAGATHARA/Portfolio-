import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  glow = false,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { 
        y: -10, 
        boxShadow: glow ? '0 0 30px rgba(0, 245, 255, 0.3)' : '0 20px 40px rgba(0, 0, 0, 0.3)' 
      } : {}}
      transition={{ duration: 0.3 }}
      className={`glass rounded-xl p-6 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
