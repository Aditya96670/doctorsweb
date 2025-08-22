import React from 'react'

const Session = () => {
  return (
    <div className="flex p-4">
        <div className="relative w-[50%] h-[20vw]">
          <div className="absolute flex justify-center items-center top-0 left-0 w-full h-full">
            <img src="Session3.png" alt="vector" />
          </div>

          <div className="absolute top-5 left-53">
            <img src="Session1.png" alt="phone"  />
          </div>

          <div className="absolute top-10 right-10">
            <img src="Session2.png" alt="frame1" />
          </div>
          <div className="absolute bottom-10 left-10">
            <img src="Session4.png" alt="frame2" />
          </div>
        </div>

        <div className="flex flex-col  w-1/2 items-center justify-center">
          <p className="text-3xl font-bold mb-4 text-[#3a643b]">
           Choose Your Session Mode
          </p>
          <p>
            Amrutam offers you to connect with patients via Instant Chat, Instant Call, or Schedule Video call. Each option offers flexibility and personalized care to suit individual needs.
          </p>
        </div>

      </div>
  )
}

export default Session