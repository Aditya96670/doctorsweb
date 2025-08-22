import React from 'react'

const CirclePart1 = () => {

     const steps = [
  {
    title: "Step 1: Get your referral code",
    description: "Contact us to receive your unique referral code.",
  },
  {
    title: "Step 2: Register on Amrutam",
    description: "Sign up on the Amrutam Doctors app or website to join our specialist network.",
  },
  {
    title: "Step 3: Complete KYC",
    description: "Fill in your details and upload the required documents for verification.",
  },
  {
    title: "Step 4: Start consulting",
    description: "Once verified, begin offering consultations and helping patients.",
  },
]

  return (
    <div>
       <div className="flex flex-col items-center justify-center mb-8">
        <h1 className="text-[#33643F] text-[40px] font-semibold">
          Join Our Circle of Care
        </h1>
        <p className="text-[20px] text-[#4C4C4C]">
          Becoming a part of Amrutam is simple
        </p>
      </div>

      <div className="flex">
        <div className="min-h-screen  flex flex-col items-center justify-center p-6">
          <div className="w-full max-w-2xl flex flex-col gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="border border-green-400 rounded-lg bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <h2 className="text-lg font-semibold text-green-800">
                  {step.title}
                </h2>
                <p className="text-gray-600 mt-2">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-[50%]">
          <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
            <img src="Circle1.png" alt="circle" className="w-full h-auto" />
          </div>
          <div className="absolute top-5 left-10">
            <img
              src="Circle2.png"
              alt="circle2"
              className="absolute top-10 right-10 w-1/3 h-auto"
            />
          </div>
          <div className="absolute top-10 right-10">
            <img src="Circle3.png" alt="circle3" className="w-1/3 h-auto" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CirclePart1