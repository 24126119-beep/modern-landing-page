"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay()]);

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 overflow-hidden" ref={emblaRef}>
        <div className="flex">
          <div className="flex-[0_0_100%] text-center">
            <p className="text-2xl italic text-gray-700 dark:text-gray-300">"Sản phẩm tuyệt vời, giúp tôi tiết kiệm 50% thời gian!"</p>
            <h4 className="mt-4 font-bold dark:text-white">- Nguyễn Văn A</h4>
          </div>
          <div className="flex-[0_0_100%] text-center">
            <p className="text-2xl italic text-gray-700 dark:text-gray-300">"Giao diện Dark Mode quá đẹp và chuyên nghiệp."</p>
            <h4 className="mt-4 font-bold dark:text-white">- Trần Thị B</h4>
          </div>
        </div>
      </div>
    </section>
  );
}