"use client";
import { motion } from "framer-motion";

const QuoteSection = () => {
  // 1. Line drawing variant (Upar se niche line banegi)
  const lineVariants = {
    hidden: { height: 0 },
    visible: { 
      height: "100%", 
      transition: { duration: 0.8, ease: "easeInOut" } 
    }
  };

  // 2. Text reveal variant (Halka sa right side par push hoga aur fade-in hoga)
  const textVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 1, ease: "easeOut", delay: 0.4 } // Line banne ke thodi der baad chalega
    }
  };

  return (
    <section className="w-full bg-white py-24 px-[5%] md:px-[10%] flex justify-center items-center select-none">
      <div className="max-w-4xl w-full flex items-stretch gap-x-6 md:gap-x-8 min-h-[80px]">
        
        {/* ======== Left Vertical Line ======== */}
        <div className="relative w-[1.5px] bg-neutral-200">
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="absolute top-0 left-0 w-full bg-[#b8956c]" // Image ke mutabiq golden/brown shade
          />
        </div>

        {/* ======== Quote Text ======== */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="flex items-center"
        >
          <p className="text-xl sm:text-2xl md:text-3xl font-ligt   text-neutral-800 italic tracking-wide leading-relaxed">
            "We believe your home should be your most honest self-expression."
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default QuoteSection;