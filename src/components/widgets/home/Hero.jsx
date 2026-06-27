"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex flex-col justify-center items-center md:items-start px-6 sm:px-[5%] py-12 text-white font-poppins overflow-hidden">
      
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/eb4f8e247573171.69de386354bea.jpg')" 
        }}
      >
        <div className="absolute inset-0 bg-black/40 md:bg-black/35" />
      </div>

      {/* Main Hero Content (Centered on Mobile, Left-aligned on Desktop) */}
      <div className="relative z-10 max-w-5xl text-center md:text-left w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut",  }}
          className="space-y-2 md:space-y-4"
        >
          <span className="text-base sm:text-lg  uppercase md:text-xl font-normal tracking-widest text-white block  first-letter:uppercase">
            Spaces that
          </span>
          
          {/* Mobile par size bada (text-5xl) kar diya hai aur text bold hai */}
          <h1 className="text-6xl sm:text-6xl md:text-7xl lg:text-[85px] font-bold tracking-tight leading-[1.1] text-white m-0 uppercase">
            Inspire <br className="hidden sm:inline" /> Everyday <br /> Living
          </h1>
        </motion.div>
      </div>

    </section>
  );
}