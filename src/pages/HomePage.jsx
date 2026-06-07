import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const HomePage = () => {
  const { language } = useLanguage();

  // Sliders dyal hero
  const heroSlides = [
    {
      titleAr: 'عباية جاكار تركي مع حرير ياباني',
      titleEn: 'Turkish Jacquard Abaya with Japanese Silk',
      subtitleAr: 'تشكيلة حصرية',
      subtitleEn: 'Exclusive Collection',
      descAr: 'جاكار تركي مع حرير ياباني مغسول كاوش بتطريز يدوي',
      descEn: 'Turkish Jacquard with Japanese Silk, hand-embroidered',
      bg: 'https://cdn.salla.sa/cdn-cgi/image/fit=scale-down,width=400,height=400,onerror=redirect,format=auto/pnnmZ/xe4HCjdjuk2ZGBr16allEFROZ0Migvef5H3olQlS.png'
    },
    {
      titleAr: 'عباية كريب ملكي عملية تغذة رسمية',
      titleEn: 'Royal Crepe Official Abaya',
      subtitleAr: 'أناقة عصرية',
      subtitleEn: 'Modern Elegance',
      descAr: 'كريب ملكي عملي مع تفته كاوش',
      descEn: 'Royal crepe with taffeta, cauch style',
      bg: 'https://cdn.salla.sa/pnnmZ/da5810cd-6570-4992-9d8c-4a372a429fcc-389.93710691824x500-T1x2her4HjqfVu4y191BXyL3zQa9I34m8Jo5HgVU.jpg'
    },
    {
      titleAr: 'عباية كريب ملكي مع تفته',
      titleEn: 'Royal Crepe with Taffeta',
      subtitleAr: 'لفترة محدودة',
      subtitleEn: 'Limited Time',
      descAr: 'خصم يصل إلى 25% على التشكيلة الفاخرة',
      descEn: 'Up to 25% OFF on luxury collection',
      bg: 'https://cdn.salla.sa/pnnmZ/5e44cdb9-fc58-4550-b8ce-0fa4aa081b9c-389.93710691824x500-AhlSI5htwlpJEc1bSSXO1ohpjSNVzxNgNMxhAgzJ.jpg'
    }
  ];

  const categories = [
    {
      nameAr: 'العبايات الفاخرة',
      nameEn: 'Luxury Abayas',
      image: 'https://cdn.salla.sa/pnnmZ/3e7851bc-77cd-4563-9fda-ca9c3f27fff4-389.93710691824x500-OZjhSw5msxp4isDDl9dsHkzK7sR1TiuaUfnfeJFZ.jpg',
      link: '/shop?category=luxury'
    },
    {
      nameAr: 'العبايات اليومية',
      nameEn: 'Everyday Abayas',
      image: 'https://cdn.salla.sa/pnnmZ/8f614aed-5bf3-4191-8f7b-ab3bdb0129b2-389.93710691824x500-kc99xiWx3k9JONOFmgxAPtId991HbiWhRtM9Tlnl.jpg',
      link: '/shop?category=everyday'
    },
    {
      nameAr: 'العبايات السوداء',
      nameEn: 'Black Abayas',
      image: 'https://cdn.salla.sa/pnnmZ/da5810cd-6570-4992-9d8c-4a372a429fcc-389.93710691824x500-T1x2her4HjqfVu4y191BXyL3zQa9I34m8Jo5HgVU.jpg',
      link: '/shop?category=black'
    }
  ];

  const newProducts = products.filter(p => p.isNew).slice(0, 4);
  const luxuryProducts = products.filter(p => p.category === 'luxury').slice(0, 4);
  const everydayProducts = products.filter(p => p.category === 'everyday').slice(0, 4);
  const blackProducts = products.filter(p => p.category === 'black').slice(0, 4);
  const bestsellerProducts = products.filter(p => p.category === 'bestseller').slice(0, 4);

  return (
    <div>
      {/* Hero Slider - مع صندوق خلف النص */}
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        loop={true}
        className="h-screen w-full"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="relative h-full w-full bg-cover bg-center bg-no-repeat"
              style={{ 
                backgroundImage: `url(${slide.bg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* طبقة سوداء فوق الصورة كلها */}
              <div className="absolute inset-0 bg-black/50" />
              
              {/* صندوق أبيض/شفاف تحت النص */}
              <div className="relative h-full flex items-center justify-center text-center px-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-3xl mx-auto bg-black/60 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-[#C9A96E]/30"
                >
                  <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] block mb-4">
                    {language === 'ar' ? slide.subtitleAr : slide.subtitleEn}
                  </span>
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-light mb-6 leading-tight text-white">
                    {language === 'ar' ? slide.titleAr : slide.titleEn}
                  </h1>
                  <p className="text-sm md:text-base text-gray-200 mb-8 max-w-2xl mx-auto">
                    {language === 'ar' ? slide.descAr : slide.descEn}
                  </p>
                  <button className="bg-[#C9A96E] text-black px-8 py-3 uppercase text-sm tracking-wider hover:bg-[#DCC48E] transition-all duration-300 rounded-lg font-medium">
                    {language === 'ar' ? 'تسوق الآن' : 'Shop Now'}
                  </button>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Categories Section */}
      <div className="py-16 md:py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'المجموعات' : 'Collections'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'تسوقي حسب الفئة' : 'Shop by Category'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <motion.a
                key={index}
                href={cat.link}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-lg cursor-pointer block"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={language === 'ar' ? cat.nameAr : cat.nameEn}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-8">
                  <h3 className="text-white text-xl md:text-2xl font-serif tracking-wide text-center px-4">
                    {language === 'ar' ? cat.nameAr : cat.nameEn}
                  </h3>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* New Arrivals Section */}
      <div className="py-16 md:py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'الوافدون الجدد' : 'New Arrivals'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'تشكيلة ربيع 2026' : 'Spring 2026 Collection'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Luxury Collection Section */}
      <div className="py-16 md:py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'المجموعة الفاخرة' : 'Luxury Collection'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'تصاميم حصرية' : 'Exclusive Designs'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {luxuryProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Black Abayas Section */}
      <div className="py-16 md:py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'العبايات السوداء' : 'Premium Black Abayas'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'أناقة سوداء' : 'Black Elegance'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {blackProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Everyday Abayas Section */}
      <div className="py-16 md:py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'العبايات اليومية' : 'Everyday Abayas'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'أناقة يومية' : 'Daily Elegance'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {everydayProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Sellers Section */}
      <div className="py-16 md:py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'الأكثر مبيعاً' : 'Best Sellers'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">
              {language === 'ar' ? 'المفضلة لدى زبائننا' : 'Customer Favorites'}
            </h2>
            <div className="w-20 h-px bg-[#C9A96E]/50 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellerProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-16 md:py-20 bg-[#111111] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#C9A96E] rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C9A96E] rounded-full filter blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="text-[#C9A96E] text-sm uppercase tracking-[0.3em]">
              {language === 'ar' ? 'تحديثات حصرية' : 'Exclusive Updates'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mt-4 mb-4">
              {language === 'ar' ? 'انضمي إلى قائمتنا البريدية' : 'Join Our Newsletter'}
            </h2>
            <p className="text-gray-400 mb-8">
              {language === 'ar'
                ? 'كوني أول من يعلم عن المجموعات الجديدة والعروض الحصرية'
                : 'Be the first to know about new collections and exclusive offers'}
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder={language === 'ar' ? 'بريدك الإلكتروني' : 'Your email address'}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#C9A96E] text-black px-8 py-3 rounded-full uppercase text-sm tracking-wider font-medium hover:bg-[#DCC48E] transition-colors"
              >
                {language === 'ar' ? 'اشتراك' : 'Subscribe'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;