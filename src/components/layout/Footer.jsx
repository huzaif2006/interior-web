"use client";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full bg-[#141414] text-white py-16 px-[5%] md:px-[10%] select-none font-light">
      <div className="max-w-7xl mx-auto flex flex-col gap-y-16">
        
        {/* ================= TOP SECTION ================= */}
        {/* Mobile par elements stack honge, tablet/desktop par full space layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6">
          
          {/* Left Side: Brand Logo & Description (Takes 6 columns) */}
          <div className="md:col-span-6 flex flex-col items-start gap-y-4 text-left">
            <h2 className="text-3xl font-serif tracking-wide text-white uppercase">
              monostudio
            </h2>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-sm font-medium font-poppin">
              A multi-disciplinary interior design studio focusing on residential projects that prioritize minimalism, texture, and light.
            </p>
          </div>

          {/* Right Side: Navigation Links (Takes 3 columns) */}
          <div className="md:col-span-3 flex flex-col items-start gap-y-4 text-left sm:pl-4 md:pl-0">
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#b8956c] uppercase">
              NAVIGATE
            </span>
            <ul className="flex flex-col gap-y-3 text-[13px] font-medium tracking-wider text-neutral-300">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">PORTFOLIO</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">PROCESS</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">ABOUT</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">SERVICES</a>
              </li>
            </ul>
          </div>

          {/* Far Right Side: Social Connect Links (Takes 3 columns) */}
          <div className="md:col-span-3 flex flex-col items-start gap-y-4 text-left">
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#b8956c] uppercase">
              CONNECT
            </span>
            <ul className="flex flex-col gap-y-3 text-[13px] font-medium tracking-wider text-neutral-300">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">INSTAGRAM</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">PINTEREST</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">WHATSAPP</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300 block">LINKEDIN</a>
              </li>
            </ul>
          </div>

        </div>

        {/* ================= BOTTOM SECTION (Copyright & Policies) ================= */}
        <div className="w-full border-t border-neutral-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-y-4 text-[10px] tracking-widest text-neutral-600 font-medium">
          
          {/* Copyright text */}
          <div className="text-center sm:text-left uppercase">
            © 2026 STUDIO INTERIOR DESIGN. ALL RIGHTS RESERVED.
          </div>

          {/* Privacy & Terms links */}
          <div className="flex gap-x-6 uppercase">
            <a href="#" className="hover:text-neutral-400 transition-colors duration-300">PRIVACY POLICY</a>
            <a href="#" className="hover:text-neutral-400 transition-colors duration-300">TERMS OF SERVICE</a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;