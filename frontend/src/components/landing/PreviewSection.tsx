"use client";

import React from 'react';

const PreviewSection = () => {
  return (
    <section id="preview" className="py-24 px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Seperti Apa Tampilan Aplikasinya?</h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Antarmuka yang clean dan intuitif, terinspirasi dari aplikasi meal planning terbaik.
            </p>
            
            <div className="space-y-10">
              {[
                { 
                  number: "01", 
                  title: "AI Meal Planning", 
                  desc: "Rencana makan mingguan dibangkitkan otomatis sesuai preferensi dan kebutuhanmu" 
                },
                { 
                  number: "02", 
                  title: "Weekly Overview", 
                  desc: "Tampilan 7 hari yang ringkas dan mudah dibaca untuk melihat seluruh menu sekaligus" 
                },
                { 
                  number: "03", 
                  title: "Quick Replace Meal", 
                  desc: "Ganti menu yang tidak kamu suka dengan sekali klik" 
                },
                { 
                  number: "04", 
                  title: "Nutrition Snapshoot", 
                  desc: "Informasi kalori & nutrisi dasar untuk setiap makanan, tanpa grafik yang berlebihan" 
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start group">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold text-2xl mr-6 group-hover:bg-blue-600 group-hover:text-white transition">
                    {item.number}
                  </div>
                  <div>
                    <h4 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - App Mockup */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-10 border-2 border-blue-100 shadow-2xl">
              {/* Mock App Header */}
              <div className="flex items-center justify-between mb-10 pb-8 border-b border-blue-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl"></div>
                  <div>
                    <div className="h-4 w-32 bg-blue-300 rounded mb-3"></div>
                    <div className="h-3 w-24 bg-blue-200 rounded"></div>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100"></div>
              </div>

              {/* Mock Calendar */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-6">
                  <div className="h-5 w-40 bg-blue-300 rounded"></div>
                  <div className="flex space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100"></div>
                    <div className="w-10 h-10 rounded-xl bg-blue-100"></div>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-3 mb-6">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, i) => (
                    <div key={i} className="text-center text-base font-medium text-blue-600">{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-3">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-16 rounded-xl ${i === 2 ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-blue-50'}`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Mock Meal Cards */}
              <div className="space-y-6">
                <div className="flex items-center p-5 bg-white rounded-2xl border-2 border-blue-100 shadow-sm">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 mr-5"></div>
                  <div className="flex-1">
                    <div className="h-5 w-48 bg-blue-300 rounded mb-3"></div>
                    <div className="h-4 w-32 bg-blue-200 rounded"></div>
                  </div>
                  <div className="w-24 h-10 bg-blue-50 rounded-xl"></div>
                </div>
                
                <div className="flex items-center p-5 bg-white rounded-2xl border-2 border-blue-100 shadow-sm">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-100 to-green-200 mr-5"></div>
                  <div className="flex-1">
                    <div className="h-5 w-40 bg-green-300 rounded mb-3"></div>
                    <div className="h-4 w-28 bg-green-200 rounded"></div>
                  </div>
                  <div className="w-24 h-10 bg-green-50 rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreviewSection;