"use client";

import { Apple } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-10 px-8 border-t border-blue-50">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Apple className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">MealPlanner</span>
              <p className="text-sm text-gray-500">Weekly Meal Planning</p>
            </div>
          </div>
          
          {/* 
          <div className="flex space-x-10 text-gray-600">
            <a href="#" className="hover:text-blue-600 transition">Terms</a>
            <a href="#" className="hover:text-blue-600 transition">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition">Contact</a>
            <a href="#" className="hover:text-blue-600 transition">Blog</a>
          </div>
          
            © {new Date().getFullYear()} MealPlanner. All rights reserved.
          */}

          <div className="text-gray-600">
            © project by Fikri
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;