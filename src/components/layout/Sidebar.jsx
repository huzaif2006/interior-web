import React, { useState } from 'react';
import { HiOutlineMenuAlt3 } from 'react-icons/hi';
import { HiOutlineXMark } from "react-icons/hi2";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import Link from 'next/link';

export default function MobileNavbar({isScrolled}) {
  const [isOpen, setIsOpen] = useState(false);

  // Links ka data taake code saaf suthra rahe
  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT US', href: '/about' },
    { name: 'PROJECTS', href: '/projects' },
    { name: 'STAGES OF WORK', href: '/stages' },
    { name: 'SERVICES', href: '/services' },
    { name: 'BLOG', href: '/blog' },
    { name: 'CONTACT US', href: '/contact' },
  ];

  return (
    <div className="md:hidden">
      {/* 1. Hamburger Menu Button (Jo hamesha screen par dikhega) */}
      <button 
        onClick={() => setIsOpen(true)} 
        className={`text-2xl  p-3   z-40  rounded-full shadow-lg cursor-pointer ${isScrolled ? "bg-black/90 text-white": "bg-white text-black"}`}
      >
        <HiOutlineMenuAlt3  strokeWidth={2.5}/>
      </button>

      {/* 2. Black Overlay Background (Peeche ka dhoondla hissa) */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300"
        />
      )}

      {/* 3. Actual Sidebar Container */}
      <section className={`fixed top-0 right-0 h-screen w-[80vw] sm:w-[60vw] bg-white z-50 p-8 shadow-2xl rounded-tl-3xl rounded-bl-3xl transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Close Button */}
        <div className="flex justify-between items-center mb-10">
          <span className="text-black font-bold text-xl tracking-wider">MONO STUDIO</span>
          <button 
            onClick={() => setIsOpen(false)} 
            className="text-3xl text-black hover:rotate-90 transition-transform duration-200 cursor-pointer"
          >
            <HiOutlineXMark strokeWidth={3} />
          </button>
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, index) => (
            <li key={index} className="w-full">
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)} // Link click hone par menu band hojaye
                className="block w-full text-[16px] font-semibold text-[#1b1a1a] py-3 px-4 rounded-xl hover:bg-[#6d1616]/5 active:bg-[#6d1616]/10 transition-colors duration-200"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

       
            <ul className='flex gap-6 p-[16px] mt-5'>
                <li><a className='text-3xl text-blue-500' target='_blank' href="http://facebook.com/Kulsoomdesignstudio?rdid=YRirIjUhtPKetlUV&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BWAThJBzd%2F#"><FaFacebook /></a></li>
                <li><a className='text-3xl text-pink-600' target='_blank' href="https://www.instagram.com/mono.space.studio?utm_source=qr&igsh=MXM4MDk0bGN2d3I3MQ%3D%3D"><FaInstagram /></a></li>
                <li><a className='text-3xl text-blue-600' target='_blank' href="https://www.linkedin.com/company/mono-space-studio/about/"><FaLinkedin /></a></li>
                <li><a className='text-3xl text-green-600' target='_blank' href="https://wa.me/message/63WQHUOLU6UUO1"><FaWhatsapp /></a></li>
            </ul>
       

        {/* Sidebar Footer (Optional: Khoobsurati ke liye) */}
        <div className="absolute bottom-8 left-8 right-8 border-t border-gray-100 pt-4 text-center">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} MONO STUDIO</p>
        </div>

      </section>
    </div>
  );
}