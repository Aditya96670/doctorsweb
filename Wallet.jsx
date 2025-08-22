import React from 'react'

const Wallet = () => {
  return (
    <div className="flex">
      <div className="flex flex-col w-1/2 items-center justify-center">
        <p className="text-3xl font-bold mb-4 text-[#3a643b]">
         Smart Wallet
        </p>
        <p>
          We understand the need for seamless transactions. With Amrutam Wallet, you can easily withdraw payments, and for your security, a one-time password is sent to your registered mobile number during withdrawals.
        </p>
      </div>

     <div className="relative w-[50%] h-[20vw] ">
          <div className="absolute flex justify-center items-center top-0 left-0 w-full h-full">
            <img src="Wallet4.png" alt=""/>
          </div>

          <div className="absolute top-5 left-53">
            <img src="Wallet1.png" alt=""/>
          </div>

          <div className="absolute top-10 right-10">
            <img src="Wallet2.png" alt=""/>
          </div>
          <div className="aabsolute bottom-10 left-10">
            <img src="Wallet3.png" alt=""/>
          </div>
        </div>

    </div>
  )
}

export default Wallet