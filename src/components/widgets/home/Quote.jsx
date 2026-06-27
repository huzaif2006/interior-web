"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="w-full bg-white text-neutral-900 py-24 md:py-36 px-6 sm:px-[8%] font-poppins relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* 1. LEFT SIDE: Pure Editorial Typography (Takes 7 columns on desktop) */}
        <div className="lg:col-span-7 space-y-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-3"
          >
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-neutral-400 block">
              The Manifesto
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-[1.05] text-neutral-900 m-0">
              Mono Space <br /> Studio
            </h2>
          </motion.div>

          {/* Main Content Paragraphs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6 text-neutral-600 font-light text-sm sm:text-base leading-relaxed tracking-wide"
          >
            <p className="text-base sm:text-lg text-neutral-800 font-medium leading-relaxed m-0">
              <span className="font-semibold text-neutral-950">Mono Space Studio</span> is a multidisciplinary interior design studio driven by the belief that great spaces shape the way we live, work, and feel. We craft environments that balance simplicity, character, and purpose transforming empty volumes into meaningful experiences.
            </p>
            <p className="m-0">
              Our approach goes beyond aesthetics. Every project begins with understanding the people who will inhabit the space, allowing us to create interiors that are deeply personal, functional, and timeless. From contemporary residences to dynamic commercial environments, we blend thoughtful design, materiality, and detail to deliver spaces that leave a lasting impression.
            </p>
            <p className="m-0 text-neutral-500">
              At Mono Space Studio, we don't simply design interiors we curate atmospheres, elevate everyday experiences, and bring visions to life with clarity, creativity, and precision.
            </p>
          </motion.div>

        </div>

        {/* 2. RIGHT SIDE: Premium Image Visual (Takes 5 columns on desktop) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, x: 20 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 w-full space-y-6"
        >
          {/* Next.js Optimized Image Wrapper */}
          <div className="relative w-full aspect-[3/4] bg-neutral-100 overflow-hidden group shadow-sm">
            <img 
              src="https://i.pinimg.com/webp85/1200x/06/41/06/064106631a0d8db9bed6bb2d710126b6.webp" 
              alt="Minimalist interior composition by Mono Space Studio"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
          </div>

          {/* Signature Tag Below Image */}
          <div className="flex justify-between items-center pt-2 border-t border-neutral-100">
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400">
              {new Date().getFullYear()} Portfolio
            </span>
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-neutral-900">
              From Dream to Reality.
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}