import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import LuxuryButton from '../components/LuxuryButton';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { language } = useLanguage();

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FiShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-6" />
          <h2 className="text-2xl font-serif mb-4">
            {language === 'en' ? 'Your cart is empty' : 'سلة التسوق فارغة'}
          </h2>
          <p className="text-gray-400 mb-8">
            {language === 'en' 
              ? 'Discover our collection and find your perfect abaya.'
              : 'اكتشفي مجموعتنا وابحثي عن العباءة المثالية لك.'}
          </p>
          <Link to="/shop">
            <LuxuryButton variant="gold">
              {language === 'en' ? 'Continue Shopping' : 'مواصلة التسوق'}
            </LuxuryButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-luxury">
        <h1 className="text-3xl md:text-4xl font-serif font-light text-center mb-12">
          {language === 'en' ? 'Shopping Cart' : 'سلة التسوق'}
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col sm:flex-row gap-6 border-b border-white/10 py-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-serif text-lg mb-2">{item.name}</h3>
                    <p className="text-luxury-gold text-sm mb-2">${item.price}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center border border-white/20 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:text-luxury-gold transition-colors"
                        >
                          <FiMinus size={14} />
                        </button>
                        <span className="px-4 py-1 text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:text-luxury-gold transition-colors"
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-serif">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white/5 p-6 rounded-lg sticky top-32">
              <h3 className="text-xl font-serif mb-6">
                {language === 'en' ? 'Order Summary' : 'ملخص الطلب'}
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'en' ? 'Subtotal' : 'المجموع الفرعي'}
                  </span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'en' ? 'Shipping' : 'الشحن'}
                  </span>
                  <span>{language === 'en' ? 'Calculated at checkout' : 'سيتم حسابه عند الدفع'}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between font-serif text-lg">
                  <span>{language === 'en' ? 'Total' : 'المجموع'}</span>
                  <span className="text-luxury-gold">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-luxury-gold text-black py-3 uppercase tracking-wider text-sm font-medium hover:bg-luxury-goldLight transition-colors mb-3">
                {language === 'en' ? 'Proceed to Checkout' : 'متابعة إلى الدفع'}
              </button>
              <button
                onClick={clearCart}
                className="w-full border border-white/20 py-3 uppercase tracking-wider text-sm hover:border-red-500 hover:text-red-500 transition-colors"
              >
                {language === 'en' ? 'Clear Cart' : 'تفريغ السلة'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;