"use client";
import { motion } from "framer-motion";
import FluidDiagonalButton from "../../shared/Button";
import Link from "next/link";

// 1. Abba (Parent) Variant: Jo saare bache (h1, p, button) ko control karega
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Har cheez 0.3 second ke gap se aayegi
    },
  },
};

// 2. Bachon (Text elements) Ka Variant
const itemVariants = {
  hidden: { opacity: 0, y: 50 }, // Shuru mein transparent aur thoda niche
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } // Smooth entrance
  },
};

const Hero = () => {
  return (
    <section className='bg-gray-600 h-screen w-full bg-[url("https://i.pinimg.com/1200x/a2/bf/57/a2bf5721623c91442df5b0404cb20ceb.jpg")] bg-cover bg-center bg-no-repeat relative flex justify-center items-center'>
      {/* Background Overlay */}
      <div className="absolute bg-black/25 inset-0"></div>

      {/* Main Container (Abba) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-[3%] md:px-[6%] relative z-10 text-white flex flex-col items-center gap-y-6 max-w-5xl"
      >
        {/* Hero heading (Bacha 1) */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl text-white font-poppins  font-bold  capitalize  text-center leading-tight"
        >
          Crafting Vision with Precision Building.
        </motion.h1>

    

        {/* Button (Bacha 3 + Hover/Tap effects) */}
        <motion.div variants={itemVariants} className="flex gap-6 ">
          <Link href="/projects"><FluidDiagonalButton text="See projects"/></Link>
          <Link href="/contact"><FluidDiagonalButton text="Contact us"/></Link>
          
         
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;