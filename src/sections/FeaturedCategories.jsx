import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

const categories = [
  {
    name: 'Premium Black Abayas',
    image: 'https://images.pexels.com/photos/16618786/pexels-photo-16618786/free-photo-of-elegant-woman-in-black-abaya.jpeg',
    link: '/shop?category=black',
  },
  {
    name: 'Luxury Collection',
    image: 'https://images.pexels.com/photos/10243762/pexels-photo-10243762.jpeg',
    link: '/shop?category=luxury',
  },
  {
    name: 'Everyday Abayas',
    image: 'https://images.pexels.com/photos/4666086/pexels-photo-4666086.jpeg',
    link: '/shop?category=everyday',
  },
];

const FeaturedCategories = () => {
  return (
    <AnimatedSection className="py-20 bg-luxury-dark">
      <div className="container-luxury">
        <div className="text-center mb-12">
          <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Shop by Category</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light mt-2">Our Collections</h2>
          <div className="w-20 h-px bg-luxury-gold/50 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer"
            >
              <Link to={category.link}>
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-8">
                  <h3 className="text-white text-xl md:text-2xl font-serif tracking-wide text-center px-4">
                    {category.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default FeaturedCategories;