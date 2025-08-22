import React from 'react'

const Timing = () => {
  return (
    <div className="flex p-4">
        <div className="relative w-[50%] h-[20vw]">
          <div className="absolute flex justify-center items-center top-0 left-0 w-full h-full">
            <img src="Timing3.png" alt="vector" />
          </div>

          <div className="absolute top-5 left-53">
            <img src="Timing1.png" alt="phone"  />
          </div>

          <div className="absolute top-10 right-10">
            <img src="Timing2.png" alt="frame1" />
          </div>
          <div className="absolute bottom-10 left-10">
            <img src="Timing4.png" alt="frame2" />
          </div>
        </div>

        <div className="flex flex-col w-1/2 items-center justify-center">
          <p className="text-3xl font-bold mb-4 text-[#3a643b]">
           Flexible Work Timing
          </p>
          <p>
           We recognize the importance of managing your time. With the availability toggle in the doctor’s app, you control when patients can book consultations, ensuring a balanced and stress-free practice.
          </p>
        </div>

      </div>
  )
}

export default Timing