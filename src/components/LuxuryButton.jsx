import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LuxuryButton = ({ children, href, onClick, variant = 'gold', className = '' }) => {
  const variants = {
    gold: 'bg-luxury-gold text-black hover:bg-luxury-goldLight',
    outline: 'border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-black',
    dark: 'bg-luxury-dark text-white hover:bg-luxury-gold hover:text-black',
  };

  const baseClasses = `inline-block px-8 py-3 uppercase tracking-wider text-sm font-medium transition-all duration-300 ${variants[variant]} ${className}`;

  const content = (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return <Link to={href}>{content}</Link>;
  }

  return <button onClick={onClick}>{content}</button>;
};

export default LuxuryButton;