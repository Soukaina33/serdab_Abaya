import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showAddedMessage, setShowAddedMessage] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { language } = useLanguage();

  const formatPrice = (price) => {
    return `${price.toLocaleString()} ₪`;
  };

  const productName = language === 'ar' ? product.name : (product.nameEn || product.name);
  const discountAmount = product.discount ? Math.floor(product.price * product.discount / 100) : 0;
  const originalPrice = product.oldPrice || (product.price - discountAmount);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    setShowAddedMessage(true);
    setTimeout(() => setShowAddedMessage(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative cursor-pointer"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden bg-luxury-dark rounded-lg">
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.6 }}
            className="aspect-[3/4] overflow-hidden"
          >
            <img
              src={product.image}
              alt={productName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://images.pexels.com/photos/10243762/pexels-photo-10243762.jpeg';
              }}
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-4 left-4 right-4 flex justify-center space-x-3"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  className="bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-luxury-gold hover:text-black transition-all duration-300"
                >
                  <FiShoppingBag size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                  }}
                  className={`backdrop-blur-md p-2 rounded-full transition-all duration-300 ${
                    isInWishlist(product.id)
                      ? 'bg-luxury-gold text-black'
                      : 'bg-white/10 text-white hover:bg-luxury-gold hover:text-black'
                  }`}
                >
                  <FiHeart size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-luxury-gold hover:text-black transition-all duration-300"
                >
                  <FiEye size={18} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {product.isNew && (
            <div className="absolute top-4 left-4 bg-luxury-gold text-black text-xs font-semibold px-2 py-1 rounded">
              {language === 'ar' ? 'جديد' : 'NEW'}
            </div>
          )}
          {product.discount && (
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              -{product.discount}%
            </div>
          )}
        </div>

        <div className="mt-4 text-center">
          <h3 className="text-sm uppercase tracking-wider text-gray-300 group-hover:text-luxury-gold transition-colors">
            {productName}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            {language === 'ar' ? 
              (product.category === 'luxury' ? 'فاخر' : product.category === 'everyday' ? 'يومي' : product.category === 'black' ? 'أسود' : 'الأكثر مبيعاً') :
              product.category
            }
          </p>
          <div className="mt-2">
            {product.oldPrice && (
              <div className="flex items-center justify-center space-x-2">
                <span className="text-luxury-gold font-medium">
                  {formatPrice(product.price)}
                </span>
                <span className="text-gray-500 text-sm line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>

      <AnimatePresence>
        {showAddedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-luxury-gold text-black px-6 py-2 rounded-full text-sm font-medium z-50 shadow-xl"
          >
            {language === 'ar' ? 'تمت الإضافة إلى السلة ✨' : 'Added to cart ✨'}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProductCard;