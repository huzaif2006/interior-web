"use client";
import { motion } from "framer-motion";

// Header content ke liye simple fade-in variant
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

// Images ki entrance ka smooth spring variant
const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 50, damping: 15 }
  }
};

const Gallery = () => {
  return (
    <section className="w-full bg-white py-24 px-[7%] md:px-[10%] flex justify-center items-center select-none">
      <div className="max-w-7xl w-full flex flex-col gap-y-12">

        {/* ======== Header Title ======== */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-left  pb-2"
        >
           <span className="text-[11px] uppercase tracking-[0.3em] text-neutral-400  font-semibold block mb-2">
             Inspirations
          </span>
          <h2 className="text-3xl md:text-5xl font-poppins font-bold text-[#1c2d42] capitalize tracking-wide">
            Gallery
          </h2>
        </motion.div>

        {/* ======== Responsive Bento Grid Custom Layout ======== */}
        {/* Mobile par simple 1 column grid, large screens par custom asymmetric heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">

          {/* ---- Left Side: Big Image (Kitchen) ---- */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}

            className="relative w-full h-[350px] sm:h-[450px] md:h-[600px] overflow-hidden rounded-sm cursor-pointer group shadow-sm"
          >
            <motion.img
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              src="https://i.pinimg.com/736x/b3/52/8c/b3528c4d66ab2581cab9ee26964a0bfc.jpg" // Apni image ka path yahan lagao
              alt="Modern Kitchen Design"
              className="w-full h-full object-cover object-center "
            />
            {/* Hover Dark Overlay Overlay */}
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </motion.div>

          {/* ---- Right Side: Stack of Two Smaller Images ---- */}
          <div className="flex flex-col gap-y-6 md:gap-y-8 w-full">

            {/* Top Right Image (Bedroom) */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}

              className="relative w-full h-[250px] sm:h-[300px] md:h-[284px] overflow-hidden rounded-sm cursor-pointer group shadow-sm"
            >
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src="https://i.pinimg.com/webp85/1200x/c8/e7/dc/c8e7dcb487d833ea2d713a4c42a12fe8.webp" // Apni image ka path yahan lagao
                alt="Minimalist Bedroom Design"
                className="w-full h-full object-cover "
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>

            {/* Bottom Right Image (Office/Study) */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}

              className="relative w-full h-[250px] sm:h-[300px] md:h-[284px] overflow-hidden rounded-sm cursor-pointer group shadow-sm"
            >
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src="https://i.pinimg.com/1200x/d3/1f/27/d31f27f4c48b788dbf6175fe0930f2f4.jpg" // Apni image ka path yahan lagao
                alt="Elegant Study Space"
                className="w-full h-full object-cover "
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>

          </div>

        </div>



      </div>
    </section>
  );
};

export default Gallery;