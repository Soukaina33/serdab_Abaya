import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { language } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-luxury-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-luxury-gold rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-gold rounded-full filter blur-3xl" />
      </div>

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">
            {language === 'en' ? 'Exclusive Updates' : 'تحديثات حصرية'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light mt-4 mb-4">
            {language === 'en' ? 'Join Our Inner Circle' : 'انضمي إلى دائرتنا الداخلية'}
          </h2>
          <p className="text-gray-400 mb-8">
            {language === 'en'
              ? 'Be the first to know about new collections, exclusive offers, and luxury events.'
              : 'كوني أول من يعلم عن المجموعات الجديدة والعروض الحصرية والفعاليات الفاخرة.'}
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-luxury-gold/20 border border-luxury-gold rounded-lg py-4 px-6"
            >
              <p className="text-luxury-gold">
                {language === 'en' ? 'Thank you for subscribing! ✨' : 'شكراً لاشتراكك! ✨'}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'en' ? 'Your email address' : 'بريدك الإلكتروني'}
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-luxury-gold transition-colors"
              />
              <button
                type="submit"
                className="bg-luxury-gold text-black px-8 py-3 rounded-full uppercase text-sm tracking-wider font-medium hover:bg-luxury-goldLight transition-colors flex items-center justify-center space-x-2 group"
              >
                <span>{language === 'en' ? 'Subscribe' : 'اشتراك'}</span>
                <FiSend className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;