import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";


import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";

const BannerSlideshow = () => {
  const images = [
    "/gallery/images/banner-img.png",
    "/gallery/images/banner-img2.png",
 
  ];

  return (
    <div className="banner-image col-lg-6 col-md-12 text-center">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }} 
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        speed={1000}
        className="mySwiper rounded shadow"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i} className="flex justify-center">
            <img
              src={img}
              alt={`Slide ${i + 1}`}
              className="img-fluid rounded"
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlideshow;
