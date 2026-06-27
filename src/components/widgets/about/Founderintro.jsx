"use client"

import { motion } from "framer-motion"

const FounderSection = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-[#faf9f6] px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full h-[450px] sm:h-[550px] md:h-[600px] relative overflow-hidden bg-neutral-200 aspect-square"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://i.pinimg.com/1200x/5c/82/50/5c825033fb29517705aa59104d736780.jpg" 
            alt="Minimalist interior portrait by Mono Space Studio" 
            className="w-full h-full object-cover object-center filter grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-700"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col justify-center text-left"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-poppins font-semibold  text-neutral-800 tracking-wide mb-8 leading-snug">
            Curating spaces that speak in whispers.
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed tracking-wide mb-6">
            Founded on the principles of architectural precision and tactile warmth, STUDIO is a sanctuary for those who seek more than just aesthetic beauty. We believe that true luxury is found in the removal of the unnecessary allowing the soul of a home to emerge through considered materials and effortless light.
          </p>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed tracking-wide mb-10 border-b border-neutral-200 pb-10">
            Our journey began with a single vision: to bridge the gap between cold modernism and traditional comfort. Every project we undertake is a dialogue between the client's lived experience and our pursuit of timeless spatial harmony. We don't just design rooms; we etch environments that foster calm and clarity.
          </p>
          

        </motion.div>

      </div>
    </section>
  )
}

export default FounderSection