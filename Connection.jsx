import React from "react";

const Connection = () => {
  return (
    <div className="flex">
      <div className="flex flex-col w-1/2 items-center justify-center">
        <p className="text-3xl font-bold mb-4 text-[#3a643b]">
          Forum for Meaningful Connections
        </p>
        <p>
          We value your journey in Ayurveda .The Amrutam Forum helps you engage with patients, answer questions, while the "Thoughts" section allows you to share deeper Ayurvedic wisdom.
        </p>
      </div>

     <div className="relative w-[50%] h-[20vw]">
          <div className="absolute flex justify-center items-center top-0 left-0 w-full h-full">
            <img src="Vector2.png" alt="vector2"/>
          </div>

          <div className="absolute top-5 left-53">
            <img src="Frame1171275481.png" alt="framw11"/>
          </div>

          <div className="absolute top-10 right-10">
            <img src="Home.png" alt="home"/>
          </div>
          <div className="aabsolute bottom-10 left-10">
            <img src="Group1000006200.png" alt="leaf"/>
          </div>
        </div>

    </div>
  );
};

export default Connection;
