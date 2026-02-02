import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";
import BannerBox from "../BannerBox";
import banner1 from '../../assets/banner1.png'
import banner2 from '../../assets/banner2.jpg'
import banner3 from '../../assets/banner3.jpg'
import banner4 from '../../assets/banner4.jpg'
const AdsBannerSlider = (props) => {
  return (
    <>
     <div className="py-5">
     <Swiper
        slidesPerView={props.item}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
             <BannerBox  img={banner1}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner2}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner3}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner4}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner1}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner2}/>
        </SwiperSlide>
        <SwiperSlide>
             <BannerBox  img={banner3}/>
        </SwiperSlide>
      </Swiper>
     </div>
    </>
  );
};

export default AdsBannerSlider;
