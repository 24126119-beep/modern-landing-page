"use client";
import { Zap, Shield, Smartphone } from "lucide-react";

const items = [
  { icon: <Zap />, title: "Tốc độ", desc: "Tải trang trong nháy mắt." },
  { icon: <Shield />, title: "Bảo mật", desc: "An toàn dữ liệu tuyệt đối." },
  { icon: <Smartphone />, title: "Mobile", desc: "Tương thích mọi thiết bị." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i} className="p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border dark:border-gray-700">
              <div className="text-indigo-600 mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2 dark:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}