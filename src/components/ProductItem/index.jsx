import React from "react";
import "../ProductItem/style.css";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import { MdOutlineShoppingCart } from "react-icons/md";

const ProductItem = () => {
  return (
    <>
      <div className="productitem shadow-lg rounded-md overflow-hidden border-1 border-[rgba(0,0,0,0.1)]">
        <div className="imgWrapper w-[230px] h-[250px] overflow-hidden rounded-md relative">
          <img
            src="https://serviceapi.spicezgold.com/download/1753722939206_125c18d6-592d-4082-84e5-49707ae9a4fd1749366193911-Flying-Machine-Women-Wide-Leg-High-Rise-Light-Fade-Stretchab-1.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <span
            className="discount flex items-center absolute top-[10px] left-[10px] z-50 bg-[#ff5252]
          text-white rounded-lg p-1 text-[12px]"
          >
            20%
          </span>
        </div>
        <div className="info p-3 bg-[#f1f1f1]">
          <h6 className="text-[14px] text-[rgba(0,0,0,0.6)]">
            <Link to={"/"} className="link transition-all">
              Flying Machine
            </Link>
          </h6>
          <h3 className="mt-1 font-[500] mb-1">
            <Link to={"/"} className="link transition-all">
              Women Wide Leg Killer...
            </Link>
          </h3>
          <Rating name="size-small" defaultValue={2} size="small" readOnly />
          <div className="flex items-center gap-26">
            <span className="oldprice line-through text-[rgba(0,0,0,0.5)]">
              $58.00
            </span>
            <span className="oldprice text-[#ff5252] font-bold">$58.00</span>
          </div>
          <div className="border-1 border-[#ff5252] p-2 mt-3 rounded-sm">
            <Link
              to={"/"}
              className="flex items-center justify-center gap-2 text-[#ff5252]
            font-bold text-[12px]"
            >
              <MdOutlineShoppingCart className="text-[16px]" />
              ADD TO CART
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductItem;
