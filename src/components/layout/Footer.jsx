"use client";

import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#141414] text-white py-16 px-[5%] md:px-[10%] select-none font-light">
      <div className="max-w-7xl mx-auto flex flex-col gap-y-16">

        {/* ================= TOP SECTION ================= */}
        {/* Mobile par elements stack honge, tablet/desktop par full space layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6">

          {/* Left Side: Brand Logo & Description (Takes 6 columns) */}
          <div className="md:col-span-6 flex flex-col items-start gap-y-4 text-left">
            <h2 className="text-3xl font-poppins font-bold tracking-wide text-white uppercase">
              mono space studio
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
                <Link href="/projects" className="hover:text-white transition-colors duration-300 block">PROJECTS</Link>
              </li>
              <li>
                <Link href="/stages" className="hover:text-white transition-colors duration-300 block">PROCESS</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-300 block">ABOUT</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors duration-300 block">SERVICES</Link>
              </li>
            </ul>
          </div>

          {/* Far Right Side: Social Connect Links (Takes 3 columns) */}
          <div className="md:col-span-3 flex flex-col items-start gap-y-4 text-left">
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#b8956c] uppercase">
              CONNECT
            </span>
            <ul className="flex gap-5 text-[13px] font-medium tracking-wider text-neutral-300">
              <li>
                {/* Facebook par target="_blank" aur rel add kar diya hai */}
                <a
                  href="https://www.facebook.com/monospacestudiooffical"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-xl transition-colors duration-300 block"
                >
                  <FaFacebook />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/mono-space-studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-xl transition-colors duration-300 block"
                >
                  <FaLinkedin />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/mono.space.studio?utm_source=qr&igsh=MXM4MDk0bGN2d3I3MQ%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-xl transition-colors duration-300 block"
                >
                  <FaInstagram />
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/message/63WQHUOLU6UUO1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white text-xl transition-colors duration-300 block"
                >
                  <FaWhatsapp />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ================= BOTTOM SECTION (Copyright & Policies) ================= */}
        <div className="w-full border-t border-neutral-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-y-4 text-[10px] tracking-widest text-neutral-600 font-medium">

          {/* Copyright text */}
          <div className="text-center sm:text-left uppercase">
            © {new Date().getFullYear()} Mono studio. ALL RIGHTS RESERVED.
          </div>




        </div>

      </div>
    </footer>
  );
};

export default Footer;