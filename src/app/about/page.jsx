"use client"

import AboutGallery from "@/components/widgets/about/Aboutgallery"
import FounderSection from "@/components/widgets/about/Founderintro"
import PhilosophySection from "@/components/widgets/about/Philosophys"
import { motion } from "framer-motion"

const AboutPage = () => {
  const sentence = "We don’t just design spaces, we shape experiences"
  
  // Pure sentence ko alag alag lafzon mein torr diya
  const words = sentence.split(" ")

  // Parent Container: Jo har lafz ko baari baari chalaye ga
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 } // 🚀 Har lafzon ke beech ka gap
    }
  }

  // Child: Jo bina hile (No X, No Y) sirf visible hoga
  const wordVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { duration: 0.5, ease: "easeIn" } 
    }
  }

  return (
    <main className="w-full min-h-screen bg-[#faf9f6]">
      <section 
        className="h-screen relative flex justify-center items-center w-full bg-cover bg-center"
        style={{ backgroundImage: "url('https://i.pinimg.com/1200x/95/95/4c/95954c3994f8f7e7098e99057ff6b8be.jpg')" }}
      >
        <div className="absolute bg-black/30 inset-0"></div>
        
        <div className="text-white relative z-20 flex flex-col justify-center items-center gap-6 text-center px-4">
          
          {/* Main Heading: Normal smooth fade (No X, No Y) */}
          <motion.h1 
            initial={{ y : 50 , opacity: 0 }}
            animate={{y : 0,  opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-white text-5xl md:text-6xl font-poppin uppercase font-bold tracking-wide"
          >
            Our Story
          </motion.h1>
          
          {/* Paragraph: Streaming / Word-by-word effect */}
          <motion.p  
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="font-[500] tracking-widest text-sm md:text-base text-neutral-200 uppercase flex flex-wrap justify-center gap-x-2"
          >
            {words.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className="inline-block" // Taake lafz smoothly apni jagah par render hon
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

        </div>
      </section>

      {/* other section */}
      <FounderSection/>
      <PhilosophySection/>
      <AboutGallery/>

    </main>
  )
}

export default AboutPage