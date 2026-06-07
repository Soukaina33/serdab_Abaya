import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import AnimatedSection from '../components/AnimatedSection';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

const ProductShowcase = ({ title, category, subtitle }) => {
  const { language } = useLanguage();
  
  const filteredProducts = products.filter(product => product.category === category);
  const displayProducts = filteredProducts.slice(0, 4);

  return (
    <AnimatedSection className="py-20 bg-luxury-black">
      <div className="container-luxury">
        <div className="text-center mb-12">
          <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">{subtitle}</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light mt-2">{title}</h2>
          <div className="w-20 h-px bg-luxury-gold/50 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {filteredProducts.length > 4 && (
          <div className="text-center mt-12">
            <button className="border border-luxury-gold text-luxury-gold px-8 py-3 uppercase text-sm tracking-wider hover:bg-luxury-gold hover:text-black transition-all duration-300">
              {language === 'en' ? 'View All' : 'عرض الكل'}
            </button>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
};

export default ProductShowcase;