import React from 'react'


const HeroSection = () => {
  return (
    <div className='bg-[#FFE6A5] h-[30vw] flex p-6'>

        <div className='flex flex-col justify-center items-start  h-full w-[60%] text-center ml-20'>
          <p className='text-sm'>Namaste , Welcome to Amrutam</p>
          <h1 className='text-[3vw] font-bold'>Join Amrutam - <span className='text-[#3a643b]'>Grow Your Practice</span>  </h1>
          <p className='text-md'>Connect with more patients , set your own schedule,<br /> and grow your Ayurvedic practice effortlessly  </p>
          <button className='bg-[#3a643b] text-lg text-white px-16 py-2 rounded-2xl mx-10 my-10'>Join Now </button>
          <div className='flex gap-10 text-center mt-4'>
            <div><span className='font-bold text-lg'>500+</span><p className='text-sm'>Average Active Users</p></div>
            <div className='h-12 w-0.5 bg-black'></div>
            <div><span className='font-bold text-lg'>40+</span><p className='text-sm'>Average daily free calls</p></div>
          </div>
        </div>

        <div className='flex justify-center items-center overflow-hidden ml-20'><img className='h-[90%]' src="/Mask group.png" alt="" /></div>
    </div>
  )
}

export default HeroSection