import React from "react";

const FreeCall = () => {
  return (
    <div className="flex flex-col h-full p-6">
      <h1 className="text-[#3a643b] text-4xl font-bold text-center">
        Why Doctors Choose Us?
      </h1>
      <p className="text-sm text-center mt-1">
        Unlock the Benefits of Smarter Healthcare Mangement and Patient Care{" "}
      </p>
      <div className="flex">
        <div className="relative w-[50%] h-[20vw]">
          <div className="absolute flex justify-center items-center top-0 left-0 w-full h-full">
            <img src="Vector.png" alt="vector" />
          </div>

          <div className="absolute top-5 left-53">
            <img src="call-outline.png" alt="phone" />
          </div>

          <div className="absolute top-10 right-10 border border-white bg-white p-4 ">
            <img src="FrameCall.png" alt="frame1" />
          </div>
          <div className="absolute bottom-10 left-10">
            <img src="FrameCall2.png" alt="frame2" />
          </div>
        </div>

        <div className="flex flex-col w-1/2 items-center justify-center">
          <p className="text-3xl font-bold mb-4">
            Instant <span className="text-[#3a643b]">FREE</span> 5-Mins Call
          </p>
          <p>
            We understand the importance of building trust with your <br />
            patients. That’s why Amrutam offers a free 5-minute call, <br />
            helping you connect instantly and foster lasting patient <br />
            relationships with ease.
          </p>
        </div>

      </div>
    </div>
  );
};

export default FreeCall;
