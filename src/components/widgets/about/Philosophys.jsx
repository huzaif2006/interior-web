"use client"

import { motion } from "framer-motion"

const PhilosophySection = () => {
  // Grids ka data array taake code saaf rahe aur repeat na karna pare
  const principles = [
    {
      num: "01",
      tag: "INTENTIONALITY",
      title: "Every line has a purpose, every material a history.",
      desc: "We reject decorative clutter. Our design decisions are rooted in functional logic and architectural integrity."
    },
    {
      num: "02",
      tag: "TACTILITY",
      title: "Organic textures that invite the human touch.",
      desc: "From hand-poured plaster to raw silk, we prioritize materials that age gracefully and feel grounded."
    },
    {
      num: "03",
      tag: "HARMONY",
      title: "The silent rhythm between space and light.",
      desc: "We treat light as a structural element, carving paths for it to illuminate the inherent beauty of the layout."
    }
  ]

  // Parent Container Variant 
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 } // Har card ke beech 0.2s ka gap
    }
  }

  // Cards ke liye smooth, light-weight animation variant
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: "easeOut" } 
    }
  }

  return (
    <section className="w-full py-20 md:py-32 bg-[#eeeeea] px-4 sm:px-8 md:px-16 lg:px-24 border-t border-neutral-300/30">
      <div className="max-w-7xl mx-auto">
        
        {/* --- TOP HEADER BLOCK --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full mb-16 md:mb-24 border-b border-neutral-300/60 pb-12"
        >
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-neutral-500 font-medium block mb-3">
            Our Core Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-popins font-semibold text-neutral-800 tracking-wide">
            Precision Meets Soul
          </h2>
        </motion.div>

        {/* --- 3-COLUMN RESPONSIVE GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-16"
        >
          {principles.map((item, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              className="flex flex-col text-left"
            >
              {/* Number and Subheading Tag */}
              <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-neutral-400 mb-6 block font-medium">
                {item.num} / {item.tag}
              </span>
              
              {/* Principle Title */}
              <h3 className="text-xl sm:text-2xl font-serif  font-medium text-neutral-800 tracking-wide leading-snug mb-4">
                {item.title}
              </h3>
              
              {/* Principle Description */}
              <p className="text-neutral-700 text-sm leading-relaxed tracking-wide font-normal">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default PhilosophySection