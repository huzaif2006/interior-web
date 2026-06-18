"use client";
import { motion } from "framer-motion";
import Image from "next/image"; // Next.js ki optimized image component
import FluidDiagonalButton from "@/components/shared/Button";

// 1. Parent Variant
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// 2. Individual Item Variant
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 60, damping: 13 } 
  },
};

const CTASection = () => {
  return (
    /* Humne bg color hata kar relative aur overflow-hidden laga diya */
    <section className="relative w-full py-32 px-[5%] md:px-[10%] flex justify-center items-center select-none text-center overflow-hidden min-h-[500px]">
      
      {/* ======== NEXT.JS BACKGROUND IMAGE ======== */}
      <Image
        src="/bg.webp" // Apni background image ka path yahan lagao
        alt="Background Texture"
        fill // Poore section ko cover kar legi
        priority // Taake yeh background image jaldi load ho
        className="object-cover object-center z-0"
      />

      {/* ======== OVERLAY (Text ko saaf dikhane ke liye) ======== */}
      {/* Agar light image hai to bg-white/60 use karo, agar dark vibe chahiye to bg-black/40 use karo */}
      <div className="absolute inset-0 bg-[#f2ebd9]/10 backdrop-blur-[5px] z-10" />

      {/* ======== CONTENT CONTAINER ======== */}
      {/* Content ko image aur overlay ke upar lane ke liye z-20 lagaya hai */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative max-w-3xl w-full flex flex-col items-center gap-y-6 md:gap-y-8 z-20"
      >
        
        {/* ======== Heading Block ======== */}
        <motion.h2 
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl font-Poppins font-bold text-white leading-tight tracking-wide"
        >
          Ready to Transform <br className="hidden sm:inline" /> Your Home?
        </motion.h2>

        {/* ======== Subtitle Paragraph ======== */}
        <motion.p 
          variants={itemVariants}
          className="text-sm md:text-[15px] text-white font-normal  leading-relaxed tracking-wide px-4"
        >
          Join our waiting list for 2025 projects or book a preliminary consultation today.
        </motion.p>

        {/* ======== Premium Call-to-Action Button ======== */}
        <motion.div variants={itemVariants} className="mt-2">
          <FluidDiagonalButton text="Start you project"/>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default CTASection;