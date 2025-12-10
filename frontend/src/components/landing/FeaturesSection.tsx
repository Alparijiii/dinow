"use client";

import { motion } from 'framer-motion';
import { Calendar, UtensilsCrossed, ShoppingCart, BarChart3 } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Calendar,
      title: "Weekly Planner",
      description: "Visual calendar untuk merencanakan makan sepekan",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: UtensilsCrossed,
      title: "Meal Library",
      description: "Koleksi resep dengan informasi nutrisi lengkap",
      color: "from-blue-400 to-blue-500"
    },
    {
      icon: ShoppingCart,
      title: "Smart Grocery List",
      description: "Daftar belanja otomatis berdasarkan meal plan",
      color: "from-blue-600 to-blue-700"
    },
    {
      icon: BarChart3,
      title: "Nutrition Dashboard",
      description: "Pantau kalori dan makronutrisi dengan grafik",
      color: "from-blue-500 to-blue-600"
    }
  ];

  return (
    <section id="features" className="py-24 px-8 bg-blue-50/50">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Fitur Utama</h2>
          <p className="text-xl text-gray-600">Semua yang Anda butuhkan untuk meal planning yang efisien</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100 hover:shadow-xl transition-all"
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8`}>
                <feature.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;