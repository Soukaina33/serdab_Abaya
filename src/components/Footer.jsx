import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo.svg';

const Footer = () => {
  const { language } = useLanguage();

  const footerLinks = {
    en: {
      about: 'About SERDAB',
      collections: 'Collections',
      help: 'Help',
      contact: 'Contact',
      faq: 'FAQ',
      shipping: 'Shipping',
      returns: 'Returns',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    ar: {
      about: 'عن سيرداب',
      collections: 'المجموعات',
      help: 'المساعدة',
      contact: 'اتصل بنا',
      faq: 'الأسئلة الشائعة',
      shipping: 'الشحن',
      returns: 'الإرجاع',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
    },
  };

  const currentText = footerLinks[language];

  return (
    <footer className="bg-luxury-dark border-t border-luxury-gold/20 pt-16 pb-8">
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <img src={logo} alt="SERDAB ABAYA" className="h-12 mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {language === 'en' 
                ? 'Experience the epitome of luxury with SERDAB ABAYA. Each piece is crafted with precision and passion for the modern woman.'
                : 'استمتعي بقمة الفخامة مع سيرداب عباية. كل قطعة مصممة بدقة وشغف للمرأة العصرية.'}
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ y: -3 }}
                href="#"
                className="text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <FiInstagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="#"
                className="text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <FaTiktok size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="#"
                className="text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <FaWhatsapp size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="#"
                className="text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <FiMail size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-6">
              {language === 'en' ? 'Quick Links' : 'روابط سريعة'}
            </h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.about}</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.collections}</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.contact}</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.faq}</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-serif mb-6">
              {language === 'en' ? 'Support' : 'الدعم'}
            </h4>
            <ul className="space-y-3">
              <li><Link to="/shipping" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.shipping}</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.returns}</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.privacy}</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{currentText.terms}</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif mb-6">
              {language === 'en' ? 'Newsletter' : 'النشرة البريدية'}
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              {language === 'en' 
                ? 'Subscribe to receive updates on new collections and exclusive offers.'
                : 'اشتركي لتلقي التحديثات حول المجموعات الجديدة والعروض الحصرية.'}
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder={language === 'en' ? 'Your email' : 'بريدك الإلكتروني'}
                className="flex-1 bg-white/5 border border-white/10 rounded-l-full px-4 py-2 text-sm focus:outline-none focus:border-luxury-gold"
              />
              <button className="bg-luxury-gold text-black px-4 py-2 rounded-r-full text-sm font-medium hover:bg-luxury-goldLight transition-colors">
                {language === 'en' ? 'Subscribe' : 'اشتراك'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-xs">
            © 2026 SERDAB ABAYA. {language === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;