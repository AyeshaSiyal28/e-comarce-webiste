import React from 'react'
import { FaShippingFast } from "react-icons/fa";
import { PiKeyReturn } from "react-icons/pi";
import { RiSecurePaymentLine } from "react-icons/ri";
import { CiGift } from "react-icons/ci";
import { BiSupport } from "react-icons/bi";
import { IoChatboxOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <div className='bg-[#fafafa]'>
       <div className='flex h-[30vh] pt-15 justify-center gap-15'>
           <div className='flex flex-col items-center gap-2'>
           <FaShippingFast className='text-4xl' />
             <h2 className='text-[20px] font-medium'>Free Shipping</h2>
             <p>For All Order Over $100</p>
           </div>
           <div className='flex flex-col items-center gap-2'>
           <PiKeyReturn className='text-4xl' />
             <h2 className='text-[20px] font-medium'>30 Days Returns</h2>
             <p>For an Exchange Product</p>
           </div>
           <div className='flex flex-col items-center gap-2'>
           <RiSecurePaymentLine className='text-4xl' />
             <h2 className='text-[20px] font-medium'>Secured Payment</h2>
             <p>Payment Cards Accepted</p>
           </div>
           <div className='flex flex-col items-center gap-2'>
           <CiGift className='text-4xl' />
             <h2 className='text-[20px] font-medium'>Special Gifts</h2>
             <p>Our First Product Order</p>
           </div>
           <div className='flex flex-col items-center gap-2'>
           <BiSupport className='text-4xl' />
             <h2 className='text-[20px] font-medium'>Support 24/7</h2>
             <p>Contact us Anytime</p>
           </div>
       </div>
       <hr />
       <div className='flex h-[70vh] gap-28 pt-10 pl-10 pr-10'>
        <div>
            <h1>Contact Us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <p>sales@yourcompany.com</p>
            <h1>(+91) 9876-543-210</h1>
            <div>
            <IoChatboxOutline />
              <h2>Online Chat <br />Get Expert Help</h2>
            </div>
        </div>
        <div>
            <h1>Products</h1>
             <p>Prices drop</p>
             <p>New products</p>
             <p>Best sales</p>
             <p>Contact us</p>
             <p>Sitemap</p>
             <p>Stores</p>
        </div>
        <div>
            <h1>Contact Us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum qui quia</p>
            <p>sales@yourcompany.com</p>
            <h1>(+91) 9876-543-210</h1>
            <div>
            <IoChatboxOutline />
              <h2>Online Chat <br />Get Expert Help</h2>
            </div>
        </div>
        <div>
            <h1>Contact Us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum qui quia</p>
            <p>sales@yourcompany.com</p>
            <h1>(+91) 9876-543-210</h1>
            <div>
            <IoChatboxOutline />
              <h2>Online Chat <br />Get Expert Help</h2>
            </div>
        </div>
       </div>
    </div>
  )
}

export default Footer
