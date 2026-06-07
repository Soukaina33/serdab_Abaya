import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiShoppingBag, FiHeart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo.svg';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { en: 'Home', ar: 'الرئيسية', path: '/' },
    { en: 'Collection', ar: 'المجموعة', path: '/shop' },
    { en: 'New Arrivals', ar: 'الوافدون الجدد', path: '/shop?category=new' },
    { en: 'Luxury', ar: 'فاخر', path: '/shop?category=luxury' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-luxury-black/95 backdrop-blur-md py-3 shadow-2xl' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-luxury-gold transition-colors"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-sm uppercase tracking-wider hover:text-luxury-gold transition-colors duration-300"
                >
                  {language === 'en' ? link.en : link.ar}
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={logo}
                alt="SERDAB ABAYA"
                className="h-12 md:h-14 object-contain"
              />
            </Link>

            {/* Icons */}
            <div className="flex items-center space-x-5">
              <form onSubmit={handleSearch} className="hidden md:block">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'en' ? 'Search...' : 'بحث...'}
                    className="bg-transparent border-b border-white/30 focus:border-luxury-gold outline-none py-1 px-2 text-sm w-40 transition-all focus:w-60"
                  />
                  <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2">
                    <FiSearch className="hover:text-luxury-gold transition-colors" />
                  </button>
                </div>
              </form>

              <button className="hover:text-luxury-gold transition-colors">
                <FiSearch className="md:hidden" size={20} />
              </button>

              <Link to="/wishlist" className="relative hover:text-luxury-gold transition-colors">
                <FiHeart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-luxury-gold text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link to="/cart" className="relative hover:text-luxury-gold transition-colors">
                <FiShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-luxury-gold text-black text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              <button className="hover:text-luxury-gold transition-colors">
                <FiUser size={20} />
              </button>

              <button
                onClick={toggleLanguage}
                className="text-xs font-medium tracking-wider border border-white/30 rounded-full px-3 py-1 hover:border-luxury-gold hover:text-luxury-gold transition-all"
              >
                {language === 'en' ? 'AR' : 'EN'}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 bottom-0 w-64 bg-luxury-black/95 backdrop-blur-md z-40 pt-24 px-6 shadow-2xl"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-wider hover:text-luxury-gold transition-colors"
                >
                  {language === 'en' ? link.en : link.ar}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;