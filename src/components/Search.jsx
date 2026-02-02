import React from 'react'
import Button from '@mui/material/Button';
import { IoSearchSharp } from "react-icons/io5";
const Search = () => {
  return (
    <div className="searchbox relative p-2">
      <input type="text" placeholder='Search for Products....' className='w-full h-[35px] focus:outline-none p-2 text-[15px]'/>
      <Button className='!absolute top-2 right-2 z-50 !w-[40px] !min-w-[40px] h-[40px] !rounded-full !text-black'><IoSearchSharp  className='text-gray-600 size-4.5'/></Button>
    </div>
  )
}

export default Search
