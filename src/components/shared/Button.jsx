"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function FluidDiagonalButton({ text = "Explore Gallery" }) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      className={`
        relative overflow-hidden group
        border-2 border-white text-black cursor-pointer bg-white sm:bg-transparent  sm:text-white
        px-6 py-3 rounded-xl
        font-body text-xs md:text-sm font-semibold tracking-wider uppercase
        md:px-8 md:py-3.5
        bg-[linear-gradient(135deg,transparent_50%,white_50%)]
        bg-[length:300%_300%]
        bg-[position:0%_0%]
        hover:bg-[position:100%_100%]
        hover:text-black
        transition-[background-position,color] duration-500 ease-in-out
      `}
    >
      <span className="relative z-10 flex items-center gap-2 justify-center whitespace-nowrap">
        {text}
        <FiArrowUpRight 
          strokeWidth={3} 
          className="text-sm md:text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" 
        />
      </span>
    </motion.button>
  );
}