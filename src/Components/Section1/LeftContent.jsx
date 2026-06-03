import React from 'react'
import { MdArrowOutward } from "react-icons/md";
const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3 '>
        <div className='p-6'>
            <h3 className='mb-7 text-5xl font-bold'>Prospective <br /> <span>Customer</span> <br />Segmentation</h3>
            <p className='text-xl font- font-medium text-gray-600'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
        </div>
      <div className='text-8xl'>
        <MdArrowOutward />
      </div>

    </div>
  )
}

export default LeftContent