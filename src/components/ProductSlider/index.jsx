import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";
import ProductItem from "../ProductItem";
const ProductSlider = (props) => {
  return (
    <div className="productslider py-5">
      <Swiper
        slidesPerView={props.item}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
        <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>

         <SwiperSlide className="!w-auto">
            <ProductItem  />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default ProductSlider;
