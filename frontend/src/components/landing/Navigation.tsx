"use client";

import { useState } from "react";
import { Apple, Lock, UserPlus, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

const Navigation = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 backdrop-blur-sm z-50 border-b border-blue-50">
      <div className="mx-auto px-6 w-full">
        <div className="flex items-center justify-between h-20">

          <a href="#hero-section">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4">
                <Apple className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MealPlanner</h1>
                <p className="text-sm text-blue-600 font-medium">
                  Weekly Meal Planning
                </p>
              </div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">

            <a href="#features">
              <button className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl transition border border-blue-200 flex items-center">
                Fitur
              </button>
            </a>

            <a href="#preview">
              <button className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl transition border border-blue-200 flex items-center">
                Preview
              </button>
            </a>

            <button 
            onClick={() => router.push("/login")}
            className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl transition border border-blue-200 flex items-center">
              <Lock className="h-5 w-5 mr-3" />
              Masuk
            </button>

            <button 
            onClick={() => router.push("/register")}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl hover:shadow-xl transition flex items-center shadow-md">
              <UserPlus className="h-5 w-5 mr-3" />
              Daftar
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-50"
          >
            {open ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </button>

        </div>

        {/* Mobile Menu Dropdown */}
        {open && (
          <div className="md:hidden flex flex-col space-y-4 pb-6 mt-4">
            <a href="#features" onClick={() => setOpen(false)}>
              <button className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
                Fitur
              </button>
            </a>

            <a href="#preview" onClick={() => setOpen(false)}>
              <button className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
                Preview
              </button>
            </a>

            <button 
            onClick={() => router.push("/login")}
            className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 flex items-center justify-center transition">
              <Lock className="h-5 w-5 mr-3" />
              Masuk
            </button>

            <button 
            onClick={() => router.push("/register")}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl shadow-md hover:shadow-xl transition flex items-center justify-center">
              <UserPlus className="h-5 w-5 mr-3" />
              Daftar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
