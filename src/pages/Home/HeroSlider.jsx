import React from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import i1 from "/image (1).jpg";
import i2 from "/image (2).jpg";
import i3 from "/image (1).avif";
const HeroSlider = () => {
  return (
    <div c>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide>
          <img
            src={i1}
            className="m-auto w-screen md:h-[600px] h-[200px] object-cover "
            alt=""
            srcset=""
          />{" "}
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img
            src={i2}
            className="m-auto w-screen md:h-[600px] h-[200px] object-cover "
            alt=""
            srcset=""
          />{" "}
        </SwiperSlide>
        <SwiperSlide>
          {" "}
          <img
            src={i3}
            className="m-auto  w-screen md:h-[600px] h-[200px] object-cover "
            alt=""
            srcset=""
          />{" "}
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HeroSlider;
