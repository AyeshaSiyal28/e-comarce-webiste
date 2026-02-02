import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
const CatSlider = () => {
  return (
    <>
      <div className="catslider">
        <div className="container">
          <Swiper
            slidesPerView={8}
            spaceBetween={10}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1763965324754_4819.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905929738_file_1734525218436_ele.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905971086_file_1734525231018_bag.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905982766_file_1734525239704_foot.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905996339_file_1734525248057_gro.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761906005923_file_1734525255799_beauty(1).png"
                    alt=""
                    className="w-[60px]"
                  />{" "}
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761906015678_file_1734525275367_well.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761906025549_file_1734525286186_jw.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905971086_file_1734525231018_bag.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to={"/"}>
                <div className="item py-6 bg-white rounded-sm flex flex-col items-center text-center">
                  <img
                    src="https://serviceapi.spicezgold.com/download/1761905929738_file_1734525218436_ele.png"
                    alt=""
                    className="w-[60px]"
                  />
                  <h3 className="mt-3">Fashion</h3>
                </div>
              </Link>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default CatSlider;
