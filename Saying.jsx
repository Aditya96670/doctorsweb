import React from 'react'

const Saying = () => {
  return (
    <div className='flex flex-col p-10 bg-[#fff7e2]'>
        <div className='flex flex-col items-center gap-4 mb-10'>
            <h1 className='font-bold text-[40px] text-[#33643F]'>What other Ayurvedic Doctors are Saying</h1>
            <p className='text-[#4C4C4C] text-[20px] font-normal'>Trusted by experts – Hear what Ayurvedic doctors say about Amrutam!</p>
        </div>
        <div className='flex justify-center items-center gap-5'>
            <img src="Saying1.png" alt="" />
            <img src="Saying2.png" alt="" />
            <img src="Saying3.png" alt="" />
        </div>
    </div>
  )
}

export default Saying