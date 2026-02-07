import React from "react";
import img1 from "../../assets/blog1.jpg";
import img2 from "../../assets/blog2.jpg";
import img3 from "../../assets/blog3.jpg";
import img4 from "../../assets/blog4.jpg";
import { IoIosArrowForward } from "react-icons/io";
const Blogs = () => {
  return (
    <div className="flex gap-4">
      <div className="w-[25%]">
        <img src={img1} alt="" className="w-[100%] h-[30vh]" />
        <h2 className="text-[17px] pt-4 font-bold">sustainable living through cutting-edge prefabricated homes</h2>
        <p className="text-[16px] pt-1 text-gray-700">
          Give2 lady of they such they sure it. Me contained explained my
          education. Vulgar as he...
        </p>
        <div className="pt-2 flex items-center gap-1">Read More<IoIosArrowForward /></div>
      </div>
      <div className="w-[25%]">
        <img src={img2} alt="" className="w-[100%] h-[30vh]" />
        <h2 className="text-[17px] pt-4 font-bold">sustainable living through cutting-edge prefabricated homes</h2>
        <p className="text-[16px] pt-1 text-gray-700">
          Give2 lady of they such they sure it. Me contained explained my
          education. Vulgar as he...
        </p>
        <div className="pt-2 flex items-center gap-1">Read More <IoIosArrowForward /></div>
      </div>
      <div className="w-[25%]">
        <img src={img3} alt="" className="w-[100%] h-[30vh]" />
        <h2 className="text-[17px] pt-4 font-bold">sustainable living through cutting-edge prefabricated homes</h2>
        <p className="text-[16px] pt-1 text-gray-700">
          Give2 lady of they such they sure it. Me contained explained my
          education. Vulgar as he...
        </p>
        <div className="pt-2 flex items-center gap-1">Read More <IoIosArrowForward /></div>
      </div>
      <div className="w-[25%]">
        <img src={img4} alt="" className="w-[100%] h-[30vh]" />
        <h2 className="text-[17px] pt-4 font-bold">sustainable living through cutting-edge prefabricated homes</h2>
        <p className="text-[16px] pt-1 text-gray-700">
          Give2 lady of they such they sure it. Me contained explained my
          education. Vulgar as he...
        </p>
        <div className="pt-2 flex items-center gap-1">Read More <IoIosArrowForward /></div>
      </div>
    </div>
  );
};
export default Blogs;
