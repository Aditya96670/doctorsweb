import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#cfcf78] bg-[#DBDCC4] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Left - Contact */}
        <div>
          <img src="Logo.png" alt="logo" className="w-70 mb-6" />
          <h3 className="mt-4 text-[28px] font-semibold text-[#33643F]">Get in touch</h3>
          <p className="mt-2 text-[20px] font-medium text-[#4C4C4C]">support@amrutam.global</p>
          <p className="mt-2 text-[20px] font-medium text-[#4C4C4C]">
            Amrutam Pharmaceuticals Pvt Ltd.,<br />
            Chitragupt ganj, Nai Sadak, Lashkar,<br />
            Gwalior – 474001
          </p>
          <p className="mt-2 text-[20px] font-medium text-[#4C4C4C]">+91 9713171999</p>
        </div>

        {/* Middle - Links */}
        <div>
          <h3 className="mb-4 text-[28px] font-semibold text-[#33643F]">Information</h3>
          <ul className="space-y-2 text-[20px] font-medium text-[#4C4C4C]">
            <li><a href="#" >About Us</a></li>
            <li><a href="#" >Terms and Conditions</a></li>
            <li><a href="#" >Privacy Policy</a></li>
            <li><a href="#" >Privacy Policy for Mobile App</a></li>
            <li><a href="#">Shipping and Return Policy</a></li>
            <li><a href="#" >International Delivery</a></li>
            <li><a href="#" >For Business, Hotels and Resorts</a></li>
          </ul>
        </div>

        {/* Right - Social */}
        <div>
          <h3 className="mb-4 text-[28px] font-semibold text-[#33643F]">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800 h-[36px] w-[36px]"><FaFacebookF /></a>
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800"><FaInstagram /></a>
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800"><FaYoutube /></a>
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800"><FaTwitter /></a>
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800"><FaLinkedinIn /></a>
            <a href="#" className="bg-green-700 text-white p-2 rounded-full hover:bg-green-800"><FaPinterestP /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
