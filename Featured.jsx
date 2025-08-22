import React from 'react'

const Featured = () => {
  return (
    <div className='fles flex-col h-[15vw] bg-[#fff7e2] p-6'>
        <h1 className='text-4xl text-center font-semibold text-[#3a643b] mb-2'>Featured</h1>
        <p className='text-sm text-center'>Recognized and celebrated by leading publications - Amrutam in the spotlight!</p>
        <div className='flex h-[70%] gap-4 mt-4'>
            <img src="Frame.png" className='h-[96px] w-[148px]' alt="time0fIndia" />
            <img src="image.png" className='h-[96px] w-[148px]' alt="yourStory" />
            <img src="image (1).png" className='h-[96px] w-[148px]' alt="traveler" />
            <img src="image (2).png" className='h-[96px] w-[148px]' alt="livingEtc" />
            <img src="image 16.png" className='h-[96px] w-[148px]' alt="voiceoffaction" />
            <img src="image 18.png" className='h-[96px] w-[148px]' alt="gq" />
            <img src="image (3).png" className='h-[96px] w-[148px]' alt="lifestylrAsia" />
            <img src="image 22.png" className='h-[96px] w-[148px]' alt="vogue" />
            <img src="image 23.png"  className='h-[96px] w-[100px]' alt="fobes30" />
        </div>
    </div>
  )
}

export default Featured