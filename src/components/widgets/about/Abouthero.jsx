"use client"

import { motion } from "framer-motion"
const Abouthero = () => {
    const sentence = "We don’t just design spaces, we shape experiences"
  const words = sentence.split(" ")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { duration: 0.5, ease: "easeIn" } 
    }
  }
  return (
    <section 
        className="h-screen relative flex justify-center items-center w-full bg-cover bg-center"
        style={{ backgroundImage: "url('https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/319ffa243489075.6982ca6c4fd52.jpg')" }}
      >
        <div className="absolute bg-black/40 inset-0"></div>
        
        <div className="text-white relative z-20 flex flex-col justify-center items-center gap-6 text-center px-4">
          
          <motion.h1 
            initial={{ y : 50 , opacity: 0 }}
            animate={{y : 0,  opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-white text-5xl md:text-6xl font-poppin uppercase font-bold tracking-wide"
          >
            Our Story
          </motion.h1>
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
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

        </div>
      </section>
  )
}

export default Abouthero