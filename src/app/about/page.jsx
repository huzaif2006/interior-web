"use client"

import { motion } from "framer-motion"
// about page
const page = () => {
  return (
    <main>
      <section className="h-screen relative flex justify-center items-center  w-full bg-[url('https://i.pinimg.com/1200x/95/95/4c/95954c3994f8f7e7098e99057ff6b8be.jpg')] bg-cover ">
      <div className="absolute bg-black/25 inset-0"></div>
      <motion.h1 initial={{ x: 50, opacity: 0 }}  animate={{x:0, opacity:1}}  className="text-white text-6xl relative z-20 font-poppin font-bold">Our Story</motion.h1>
      </section>
    </main>
  )
}

export default page