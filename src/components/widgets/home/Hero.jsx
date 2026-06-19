"use client";
import { motion } from "framer-motion";
import FluidDiagonalButton from "../../shared/Button";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

const Hero = () => {
  return (
    <section className='bg-gray-600 h-screen w-full bg-[url("https://i.pinimg.com/1200x/a2/bf/57/a2bf5721623c91442df5b0404cb20ceb.jpg")] bg-cover bg-center bg-no-repeat relative flex justify-center items-center'>
      <div className="absolute bg-black/25 inset-0"></div>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-[3%] md:px-[6%] relative z-10 text-white flex flex-col items-center gap-y-6 max-w-5xl"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl text-white font-poppins  font-bold  capitalize  text-center leading-tight"
        >
          Crafting Vision with Precision Building.
        </motion.h1>
        <motion.div variants={itemVariants} className="flex gap-6 ">
          <Link href="/projects"><FluidDiagonalButton text="See projects"/></Link>
          <Link href="/contact"><FluidDiagonalButton text="Contact us"/></Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;