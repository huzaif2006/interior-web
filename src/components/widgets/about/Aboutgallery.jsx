"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const AboutGallery = () => {
  const galleryImages = [
    {
      src: "https://i.pinimg.com/736x/87/a4/61/87a461af26eb4f3b585d813043dc413a.jpg",
      alt: "Minimalist living space with tactile elements"
    },
    {
      src: "https://images.unsplash.com/photo-1611816055460-618287c870bd?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Architectural wooden staircase with mood lighting"
    },
    {
      src: "https://i.pinimg.com/736x/83/2a/ef/832aef17eae1e044b88679da2f5b4970.jpg",
      alt: "Interior design material moodboard and textures"
    },
    {
      src: "https://i.pinimg.com/736x/8c/6f/09/8c6f09bc1690dc554f478a0311e3edd8.jpg",
      alt: "Minimalist corridor with structural sunlight shadows"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  }

  return (
    // pb-36 aur md:pb-44 kiya taake mobile aur desktop dono par niche wale cards ke liye poori jagah bache
    <section className="w-full pt-16 pb-25 md:pt-26 md:pb-26 bg-[#faf9f6] px-4 sm:px-8 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* 🚀 FIX: Default grid-cols-2 rakha hai taake mobile screen par bhi seedha 2 columns banein aur grid break na ho 
        */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
        >
          {galleryImages.map((img, index) => {
            // Index 1 aur 3 waale cards (right side columns) hamesha niche push honge
            const isEvenColumn = index % 2 === 1;

            return (
              <motion.div 
                key={index}
                variants={imageVariants}
                // 🚀 FIX: 'mt-10 sm:mt-16 lg:mt-13' se mobile par bhi upar-neeche layout tight aur perfect dikhega
                className={`w-full relative overflow-hidden bg-neutral-100 aspect-[3/4] transition-transform duration-500
                  ${isEvenColumn ? "mt-6 sm:mt-14 lg:mt-13" : "mt-0"}`}
              >
                <Image 
                  src={img.src} 
                  alt={img.alt}
                  fill 
                  sizes="(max-w-768px) 50vw, 25vw" 
                  className="object-cover object-center filter contrast-[1.05] hover:grayscale-0 hover:scale-105 transition-all duration-700 ease-out"
                  priority={index < 2} 
                />
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}

export default AboutGallery