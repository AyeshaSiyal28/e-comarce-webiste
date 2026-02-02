import Button from "@mui/material/Button";
import React, { useState } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { LiaAngleDownSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { GoRocket } from "react-icons/go";
import CategoryPanel from "./CategoryPanel";
import './style.css'
const Navigation = () => {
  const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);
  const openCategory = () => {
    setIsOpenCatPanel(true);
  };
  return (
    <>
      <nav className="py-1">
        <div className="container flex items-center justify-end gap-10">
          <div className="col_1 w-[20%]">
            <Button className="!text-black gap-2 w-full" onClick={openCategory}>
              <HiMenuAlt1 className="text-[20px]" /> SHOP BY CATEGORIES
              <LiaAngleDownSolid className="text-[15px] ml-auto" />
            </Button>
          </div>
          <div className="col_2 w-[63%]">
            <ul className="flex items-center gap-6 nav">
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Home
                </Link>
              </li>
              <li className="list-none relative">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Fashion
                </Link>
                <div className="submenu absolute top-[120%] left-0 min-w-[200px] bg-white shadow-md opacity-0 transition-all">
                    <ul>
                        <li className="list-none w-full">
                        <Link to={'/men'}>
                            <Button className="!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start">Men</Button>
                            </Link>
                        </li>
                        <li className="list-none">
                        <Link to={'/women'}>
                            <Button className="!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start">Women</Button>
                            </Link>
                        </li>
                        <li className="list-none">
                        <Link to={'/kids'}>
                            <Button className="!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start">Kids</Button>
                            </Link>
                        </li>
                        <li className="list-none">
                        <Link to={'/girls'}>
                            <Button className="!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start">Girls</Button>
                            </Link>
                        </li>
                        <li className="list-none">
                        <Link to={'/boys'}>
                            <Button className="!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start">Boys</Button>
                            </Link>
                        </li>
                    </ul>
                </div>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Electronics
                </Link>
                
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Bags
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Footwear
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Groceries
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Beauty
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Wellness
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to={"/"}
                  className="link transition text-[15px] font-[500]"
                >
                  Jewellery
                </Link>
              </li>
            </ul>
          </div>

          <div className="col_3 w-[18%]">
            <p className="flex items-center gap-3 mb-0 mt-0">
              <GoRocket />
              Free International Delivery
            </p>
          </div>
        </div>
      </nav>

      <CategoryPanel
        isOpenCatPanel={isOpenCatPanel}
        setIsOpenCatPanel={setIsOpenCatPanel}
      />
    </>
  );
};

export default Navigation;
