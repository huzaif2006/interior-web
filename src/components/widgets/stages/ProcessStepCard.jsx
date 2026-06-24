"use client";
import { motion } from "framer-motion";

export default function ProcessStepCard({ step }) {
  const { number, title, description, timeline, image, isReversed } = step;

  return (
    <div className="w-full bg-[#FAF8F5] border-b border-neutral-200/60">
      {/* Main Container Wrapper with explicit max-width and balanced row-reversal */}
      <div className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center py-12 md:py-20 px-6 sm:px-12 md:px-16 gap-12 md:gap-20 ${
        isReversed ? 'md:dir-rtl' : ''
      }`} style={{ direction: isReversed ? 'rtl' : 'ltr' }}>
        
        {/* Text Area (Ltr reset ensures typography flow doesn't break during reversal) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full space-y-4 md:space-y-6"
          style={{ direction: 'ltr' }}
        >
          {/* Large Stylized Number */}
          <span className="text-4xl md:text-6xl font-light font-serif italic text-[#C5A880]/40 block leading-none tracking-tight">
            {number}
          </span>
          
          {/* Heading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-light tracking-tight font-heading mb-2 text-neutral-900 m-0">
            {title}
          </h2>
          
          {/* Paragraph Narrative */}
          <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed tracking-wide max-w-md m-0">
            {description}
          </p>

          
         
        </motion.div>

        {/* Floating Image Area with White/Beige Background Border Spacing */}
        <div className="w-full" style={{ direction: 'ltr' }}>
          <div className="aspect-[4/3] sm:aspect-[3/2] md:aspect-[4/3] w-full bg-neutral-100 overflow-hidden relative shadow-sm">
            <motion.img 
              initial={{ scale: 1.03, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
              src={image} 
              alt={title} 
              className="w-full h-full object-cover filter contrast-[1.01] brightness-[0.99] transition-transform duration-700 hover:scale-103"
            />
          </div>
        </div>

      </div>
    </div>
  );
}