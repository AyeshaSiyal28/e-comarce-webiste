import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css/pagination";
import "swiper/css/navigation";
import image1 from "../../assets/adver1.jpg";
import "../Advertising/";
import "../Advertising/Styel.css";
// import required modules
import { Parallax, Pagination, Navigation, Autoplay } from "swiper/modules";

export default function Advertising() {
  return (
    <>
      <div className="home-slider">
        <Swiper
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          speed={600}
          parallax={true}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Parallax, Pagination, Navigation]}
          className="mySwiper"
        >
          <div
            slot="container-start"
            className="parallax-bg"
            style={{
              "background-image": `url(${image1})`,
            }}
            data-swiper-parallax="-23%"
          ></div>
          <SwiperSlide>
            <div className="subtitle" data-swiper-parallax="-200">
              Big saving days sale
            </div>
            <div className="title" data-swiper-parallax="-300">
              Apple iPhone 13 128 GB, <br />Pink
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
               Starting At Only  <span className="text-span">$35,500,00</span>
              </p>
            </div>
            <div className="button">
                <button>SHOP NOW</button>
            </div>
          </SwiperSlide>
          <SwiperSlide>
          <div className="subtitle" data-swiper-parallax="-200">
              Big saving days sale
            </div>
            <div className="title" data-swiper-parallax="-300">
            Buy New Trend Women <br /> Black Cotton Blend Top |<br /> top for women top...
            </div>
            <div className="text" data-swiper-parallax="-100">
              <p>
               Starting At Only  <span className="text-span">$155,00,00</span>
              </p>
            </div>
            <div className="button">
                <button>SHOP NOW</button>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
