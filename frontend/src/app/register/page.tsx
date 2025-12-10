"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { Apple } from "lucide-react";

export default function RegisterPage() {
  const { register, handleSubmit } = useForm();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setMsg("");

      const res = await api.post("/register", data);

      setMsg("Berhasil daftar! Mengalihkan ke halaman login...");
      
      // redirect ke login setelah 1 detik
      setTimeout(() => {
        router.push("/login");
      }, 1000);

    } catch (err: any) {
      setMsg(err.response?.data?.error || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50/50 px-6">
        <div className="border border-blue-100 shadow-xl rounded-2xl p-10 w-full max-w-md">
          
          <div className="flex items-center my-5">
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

          <h1 className="text-xl font-bold text-gray-900 mb-3">Selamat Datang di MealPlanner!</h1>
          <p className="text-gray-600 mb-10">Buat akun baru untuk melanjutkan.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <input
              {...register("username")}
              placeholder="Username"
              className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <input
              {...register("email")}
              placeholder="Email"
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <input
              {...register("password")}
              placeholder="Password"
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium shadow-md hover:shadow-xl transition"
            >
              {loading ? "Memproses..." : "Daftar"}
            </button>

          </form>

          {msg && (
            <p className="text-center text-blue-600 font-medium mt-6">
              {msg}
            </p>
          )}

          <p className="text-center text-gray-600 mt-6">
            Sudah punya akun?
            <a href="/login" className="text-blue-600 font-medium ml-1">Masuk</a>
          </p>

        </div>
      </div>
  );
}
