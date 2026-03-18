"use client";
import { useState, useEffect } from "react";
import { Menu, X, Rocket } from "lucide-react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
// NHẬP KHÔNG CÓ DẤU NGOẶC NHỌN { }
import ThemeToggle from "./ThemeToggle"; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Trang chủ", to: "hero" },
    { name: "Tính năng", to: "features" },
    { name: "Khách hàng", to: "testimonials" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur-md py-3 shadow-md border-b dark:border-gray-800" : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <Link to="hero" smooth={true} className="flex items-center gap-2 cursor-pointer">
            <Rocket className="text-indigo-600" size={30} />
            <span className="font-bold text-2xl text-gray-900 dark:text-white font-sans">NextGen</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.to} smooth={true} offset={-80} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer">
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4 border-l dark:border-gray-700 pl-6">
              <ThemeToggle /> 
              <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-indigo-700 transition-all">
                Bắt đầu ngay
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 dark:text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-950 border-b dark:border-gray-800 px-4 py-6 space-y-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <Link key={link.name} to={link.to} smooth={true} onClick={() => setIsOpen(false)} className="block text-lg font-medium dark:text-white">
                {link.name}
              </Link>
            ))}
            <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Bắt đầu ngay</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}