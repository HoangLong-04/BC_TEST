import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import HeroBanner from "./components/HeroBanner";

import "swiper/css";

function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiper, setSwiper] = useState(null);

  const data = [1, 2, 3];

  return (
    <div className="relative">
      {/* Carousel */}
      <Swiper
      className="z-1"
        modules={[Autoplay]}
        onSwiper={setSwiper}
        loop
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
      >
        {data.map((item) => (
          <SwiperSlide key={item}>
            <HeroBanner />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination dạng thanh */}
      <div className="flex justify-center gap-2 py-5">
        {data.map((_, index) => (
          <button
            key={index}
            onClick={() => swiper?.slideToLoop(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-12 bg-gray-800"
                : "w-5 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;