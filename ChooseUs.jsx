import React from 'react'
import FreeCall from './FreeCall'
import Connection from './Connection'
import Session from './Session'
import Wallet from './Wallet'
import Timing from './Timing'

const ChooseUs = () => {
  return (
    <div className='flex flex-col p-10 bg-[#fff7e2]'>
        <FreeCall/>
        <Connection/>
        <Session/>
        <Wallet/>
        <Timing/>
    </div>
  )
}

export default ChooseUs