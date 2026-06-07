import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const ShopPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeFilter, setActiveFilter] = useState('all');
  const { language } = useLanguage();

  const categories = [
    { id: 'all', nameEn: 'All', nameAr: 'الكل' },
    { id: 'new', nameEn: 'New Arrivals', nameAr: 'الوافدون الجدد' },
    { id: 'bestseller', nameEn: 'Best Sellers', nameAr: 'الأكثر مبيعاً' },
    { id: 'luxury', nameEn: 'Luxury', nameAr: 'فاخر' },
    { id: 'everyday', nameEn: 'Everyday', nameAr: 'يومي' },
    { id: 'black', nameEn: 'Black Abayas', nameAr: 'عبايات سوداء' },
  ];

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    let filtered = products;
    
    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }
    
    if (search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  }, [searchParams]);

  const handleFilter = (categoryId) => {
    setActiveFilter(categoryId);
    if (categoryId === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === categoryId));
    }
  };

  return (
    <div className="pt-32 pb-20 bg-luxury-black">
      <div className="container-luxury">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-light">
            {language === 'en' ? 'Our Collection' : 'مجموعتنا'}
          </h1>
          <div className="w-20 h-px bg-luxury-gold/50 mx-auto mt-4 mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Discover our curated selection of premium abayas, each piece designed with elegance and sophistication.'
              : 'اكتشفي مجموعتنا المختارة من العبايات الفاخرة، كل قطعة مصممة بأناقة ورقي.'}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleFilter(cat.id)}
              className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                activeFilter === cat.id
                  ? 'bg-luxury-gold text-black'
                  : 'border border-luxury-gold/30 text-white hover:border-luxury-gold'
              }`}
            >
              {language === 'en' ? cat.nameEn : cat.nameAr}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400">
              {language === 'en' ? 'No products found.' : 'لا توجد منتجات.'}
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;