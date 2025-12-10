"use client";

import { motion } from 'framer-motion';
import { Sparkles, CheckCircle, Users, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id='hero-section' className="pt-32 px-8">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-blue-50 text-blue-600 rounded-full text-base font-medium mb-8">
              <Sparkles className="h-5 w-5 mr-3" />
              Meal Planning Revolusi
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-8">
              Rencanakan Makanan Mingguan
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-600 mt-4">
                Dalam Satu Tempat
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Buat meal plan, generate daftar belanja, dan track nutrisi dengan interface yang sederhana dan powerful.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex gap-6 justify-center mb-16">
              <button 
              className="px-8 py-4 border-2 border-blue-200 text-blue-600 font-medium rounded-2xl hover:bg-blue-50 transition-all text-lg">
                Join Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;