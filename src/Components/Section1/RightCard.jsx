import React from "react";
import { FaArrowRight } from "react-icons/fa6";
const RightCard = () => {
  return (
    <div className="h-full overflow-hidden relative w-60 rounded-4xl">
      <img
        className="h-full w-full object-cover"
        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"
        alt=""
      />
      <div className="absolute top-0 left-0 h-full w-full bg-red-500 p-6 flex flex-col justify-between">
        <h1 className='bg-white text-2xl font-semibold rounded-full h-9 w-9 flex justify-center items-center'>1</h1>
        <div className="text-lg leading-normal">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus id placeat illo aliquid alias! Alias.</div>
        <div className='flex justify-between'>
          <button className='bg-blue-500 text-white font-medium px-8 py-3 rounded-full'>Satisfied</button>
          <button className='bg-blue-500 text-white font-medium px-3 py-2 rounded-full'><FaArrowRight /></button>
        </div>
      </div>
    </div>
  );
};

export default RightCard;
