import React from "react";

const CirclePart2 = () => {
  return (
    <div>

      <div className="flex justify-center items-center gap-[36px]">
        <button className="px-[16px] py-[12px] h-[58px] w-[156px] rounded-[8px] border-solid bg-[#3A643C] text-white ">
          Consultations
        </button>
        <button className="px-[16px] py-[12px] h-[58px] w-[156px] border-[1px] rounded-[8px] border-solid text-[#3A643C]">
          Payment withdrawal
        </button>
        <button className="px-[16px] py-[12px] h-[58px] w-[156px] border-[1px] rounded-[8px] border-solid text-[#3A643C]">
          Schedule
        </button>
      </div>

      <div className="flex justify-between items-center mt-[24px]">
        <div className="flex flex-col items-center">
          <p className="font-bold text-[24px] text-[#3A643C] ">Value Your Practice</p> <img className="" src="Circle4.png" alt="" />
        </div>
        <div className="flex flex-col items-center">
          <img src="Circle5.png" alt="" /> <p className="font-bold text-[24px] text-[#3A643C] ">Today's Healing Journey</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold text-[24px] text-[#3A643C] ">Consultation Details</p> <img src="Circle6.png" alt="" />
        </div>
      </div>

        <div className="flex justify-center items-center mt-[24px]">
            <button className="w-[161px] h-[56px] rounded-[12px] bg-[#3A643C] text-white font-bold px-[36px] py-[12px]">Join Now</button>
        </div>

    </div>
  );
};

export default CirclePart2;
