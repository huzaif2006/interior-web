"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ServiceCard({ service }) {
  const { title, description, includes, image, isReversed } = service;

  return (
    <div className={`flex flex-col md:flex-row border-t border-neutral-200/60 w-full ${isReversed ? 'md:flex-row-reverse' : ''}`}>
      {/* Image Area */}
      <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-auto md:h-[600px] bg-neutral-100 overflow-hidden group relative">
        <motion.img 
          initial={{ scale: 1.05, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
          src={image} 
          alt={title} 
          className="w-full h-full object-cover filter contrast-[1.02] brightness-[0.98] transition-transform duration-700 "
        />
      </div>

      {/* Text Area */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full md:w-1/2 p-6 sm:p-10 md:p-16 lg:p-20 flex flex-col justify-between bg-[#FAF8F5] min-h-[400px] md:h-[600px]"
      >
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight font-heading  text-neutral-900">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 font-[400] leading-relaxed tracking-wide">
            {description}
          </p>

          <div className="pt-2 space-y-2">
            <span className="text-[10px] md:text-[12px] uppercase tracking-[0.2em] text-neutral-600 block font-semibold">
              Includes:
            </span>
            <ul className="list-none p-0 m-0 space-y-2">
              {includes.map((item, i) => (
                <li key={i} className="text-s sm:text-sm text-neutral-500 font-[400] tracking-wide flex items-center gap-2">
                  <span className="w-1 h-1 bg-neutral-400 rounded-full shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 mt-8 border-t border-neutral-200/60 flex justify-end items-center">
          <button className="group flex items-center gap-1 text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-neutral-800 hover:text-black transition-colors py-2">
           <Link href="/contact">Get Started</Link>
            <FiArrowUpRight className="text-xs md:text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}