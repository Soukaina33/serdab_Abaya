import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiMinus, FiPlus, FiChevronRight } from 'react-icons/fi';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { language } = useLanguage();

  const product = products.find(p => p.id === parseInt(id));
  
  // Related products
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  const formatPrice = (price) => `${price.toLocaleString()} ₪`;

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-serif text-white mb-4">
            {language === 'ar' ? 'المنتج غير موجود' : 'Product Not Found'}
          </h2>
          <Link to="/shop" className="text-[#C9A96E] hover:underline">
            {language === 'ar' ? 'العودة إلى المتجر' : 'Back to Shop'}
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="pt-32 pb-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
          <Link to="/" className="hover:text-[#C9A96E] transition">
            {language === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          <FiChevronRight size={14} />
          <Link to="/shop" className="hover:text-[#C9A96E] transition">
            {language === 'ar' ? 'المتجر' : 'Shop'}
          </Link>
          <FiChevronRight size={14} />
          <span className="text-[#C9A96E]">
            {language === 'ar' ? product.name : product.nameEn || product.name}
          </span>
        </div>

        {/* Product Detail */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="sticky top-32 overflow-hidden rounded-lg bg-[#111111]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            {/* Category Badge */}
            <span className="text-[#C9A96E] text-sm uppercase tracking-wider">
              {product.category === 'luxury' ? (language === 'ar' ? 'فاخر' : 'Luxury') :
               product.category === 'everyday' ? (language === 'ar' ? 'يومي' : 'Everyday') :
               (language === 'ar' ? 'الأكثر مبيعاً' : 'Best Seller')}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-serif text-white mt-2 mb-4">
              {language === 'ar' ? product.name : product.nameEn || product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center space-x-3 mb-6">
              <span className="text-3xl font-serif text-[#C9A96E]">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-gray-500 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              {product.discount && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                {language === 'ar' ? 'اختر المقاس' : 'Select Size'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-full border transition-all duration-300 ${
                      selectedSize === size
                        ? 'border-[#C9A96E] bg-[#C9A96E]/10 text-[#C9A96E]'
                        : 'border-white/20 text-white hover:border-[#C9A96E]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                {language === 'ar' ? 'الكمية' : 'Quantity'}
              </h3>
              <div className="flex items-center border border-white/20 rounded-lg w-32">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-white hover:text-[#C9A96E] transition"
                >
                  <FiMinus />
                </button>
                <span className="flex-1 text-center text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-white hover:text-[#C9A96E] transition"
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#C9A96E] text-black py-3 uppercase text-sm tracking-wider font-medium hover:bg-[#DCC48E] transition-colors flex items-center justify-center space-x-2"
              >
                <FiShoppingBag />
                <span>{language === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`px-8 py-3 border transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isInWishlist(product.id)
                    ? 'border-[#C9A96E] text-[#C9A96E]'
                    : 'border-white/20 text-white hover:border-[#C9A96E]'
                }`}
              >
                <FiHeart className={isInWishlist(product.id) ? 'fill-[#C9A96E]' : ''} />
                <span>{language === 'ar' ? 'المفضلة' : 'Wishlist'}</span>
              </button>
            </div>

            {/* Product Details */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'ar' ? 'الرمز' : 'SKU'}:
                  </span>
                  <span className="text-white">AB-{product.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'ar' ? 'الخامة' : 'Material'}:
                  </span>
                  <span className="text-white">
                    {language === 'ar' ? 'كريب فاخر' : 'Premium Crepe'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'ar' ? 'التصنيف' : 'Category'}:
                  </span>
                  <span className="text-white">
                    {product.category === 'luxury' ? (language === 'ar' ? 'فاخر' : 'Luxury') :
                     product.category === 'everyday' ? (language === 'ar' ? 'يومي' : 'Everyday') :
                     (language === 'ar' ? 'الأكثر مبيعاً' : 'Best Seller')}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-12">
              <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
                {language === 'ar' ? 'قد يعجبك أيضاً' : 'You May Also Like'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif text-white mt-2">
                {language === 'ar' ? 'منتجات مشابهة' : 'Related Products'}
              </h2>
              <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={relatedProduct} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;