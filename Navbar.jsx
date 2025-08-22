import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-[8vw] flex flex-col items-center justify-around bg-[#fff7e2] p-6 '>
        <h1 className='text-4xl text-[#3a643b] tracking-widest font-bold '>AMRUTAM</h1>
        <div className='flex gap-4 '>
            <Link to="/about-us">About Us</Link>
            <Link to="/onboarding">Onboarding</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/testimonials">Testimonials</Link>
        </div>
    </div>
  )
}

export default Navbar