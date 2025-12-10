"use client";

import { useState } from "react";
import { Apple, Menu, X, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { removeToken } from "@/lib/auth";

const DashboardNavbar = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.post("/logout"); // hit BE
    } catch (err) {
      console.log("Logout error:", err);
    }

    removeToken();              // hapus token FE
    router.push("/login");      // redirect
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-blue-200">
      <div className="mx-auto px-6 w-full">

        {/* TOP NAV ROW */}
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Apple className="h-7 w-7 text-white" />
            </div>
          </div>

          {/* CENTER MENU (DESKTOP) */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
            onClick={() => router.push("dashboard")}
            className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
              Dashboard
            </button>

            <button 
            onClick={() => router.push("mealplan")}
            className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
              Meal Plan
            </button>

            <button 
            onClick={() => router.push("preferences")}
            className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
              Preferences
            </button>

            <button 
            onClick={() => router.push("settings")}
            className="px-8 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition">
              Settings
            </button>
          </div>

          {/* LOGOUT (DESKTOP, RIGHT SIDE) */}
          <div className="hidden md:flex items-center">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-6 py-3 text-red-600 font-medium hover:bg-red-50 rounded-xl border border-red-200 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>

          {/* MOBILE HAMBURGER */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-50"
          >
            {open ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden flex flex-col space-y-4 pb-6 mt-4">
            
            <button 
              className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition"
              onClick={() => setOpen(false)}
            >
              Dashboard
            </button>

            <button
              className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition"
              onClick={() => setOpen(false)}
            >
              Meal Plan
            </button>

            <button 
              className="w-full px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 rounded-xl border border-blue-200 transition"
              onClick={() => setOpen(false)}
            >
              Settings
            </button>

            {/* LOGOUT MOBILE */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 text-red-600 font-medium hover:bg-red-50 rounded-xl border border-red-200 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>

          </div>
        )}

      </div>
    </nav>
  );
};

export default DashboardNavbar;
