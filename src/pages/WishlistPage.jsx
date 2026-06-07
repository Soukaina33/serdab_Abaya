import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import LuxuryButton from '../components/LuxuryButton';

const WishlistPage = () => {
  const { wishlistItems } = useWishlist();
  const { language } = useLanguage();

  if (wishlistItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FiHeart className="w-16 h-16 text-gray-600 mx-auto mb-6" />
          <h2 className="text-2xl font-serif mb-4">
            {language === 'en' ? 'Your wishlist is empty' : 'قائمة الرغبات فارغة'}
          </h2>
          <p className="text-gray-400 mb-8">
            {language === 'en' 
              ? 'Save your favorite items here.'
              : 'احفظي العناصر المفضلة لديك هنا.'}
          </p>
          <Link to="/shop">
            <LuxuryButton variant="gold">
              {language === 'en' ? 'Explore Collection' : 'استكشفي المجموعة'}
            </LuxuryButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-luxury">
        <h1 className="text-3xl md:text-4xl font-serif font-light text-center mb-4">
          {language === 'en' ? 'My Wishlist' : 'قائمة الرغبات'}
        </h1>
        <p className="text-gray-400 text-center mb-12">
          {wishlistItems.length} {language === 'en' ? 'items saved' : 'عنصر محفوظ'}
        </p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default WishlistPage;