import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href, 
  className = '',
  icon: Icon,
  ...props 
}) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 justify-center';
  
  const variants = {
    primary: 'bg-gradient-to-r from-neon-cyan to-neon-purple hover:shadow-neon-cyan hover:scale-105',
    outline: 'border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-dark-900 hover:shadow-neon-cyan',
    ghost: 'text-neon-cyan hover:bg-neon-cyan/10',
  };

  const Component = motion[href ? 'a' : 'button'];

  return (
    <Component
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      href={href}
      {...props}
    >
      {Icon && <Icon className="text-xl" />}
      {children}
    </Component>
  );
};

export default Button;
