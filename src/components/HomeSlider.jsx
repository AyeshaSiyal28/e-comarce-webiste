import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import img1 from "../assets/homeslides1.jpg";
import img2 from "../assets/homeslides2.jpg";
import img3 from "../assets/homeslides3.jpg";
import img4 from "../assets/homeslides4.jpg";
import img5 from "../assets/homeslides5.jpg";
import { Navigation, Autoplay } from "swiper/modules";
const HomeSlider = () => {
  return (
    <>
      <div className="homeslide py-5">
        <div className="container">
          <Swiper
            spaceBetween={20}
            navigation={true}
            modules={[Navigation,Autoplay]}
            className="sliderhome"
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
          >
            <SwiperSlide>
              <div className="item rounded-2xl overflow-hidden">
                <img src={img1} alt="" className="w-full" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="item rounded-2xl overflow-hidden">
                <img src={img2} alt="" className="w-full" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="item rounded-2xl overflow-hidden">
                <img src={img3} alt="" className="w-full" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="item rounded-2xl overflow-hidden">
                <img src={img4} alt="" className="w-full" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="item rounded-2xl overflow-hidden">
                <img src={img5} alt="" className="w-full" />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default HomeSlider;
