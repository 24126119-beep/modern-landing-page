"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-16 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6"
        >
          Xây dựng tương lai với <span className="text-indigo-600">NextGen</span>
        </motion.h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          Landing Page hiện đại, tối ưu tốc độ và giao diện người dùng đỉnh cao.
        </p>
        <button className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all">
          Bắt đầu miễn phí
        </button>
      </div>
    </section>
  );
}