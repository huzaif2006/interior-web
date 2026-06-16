"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "Minimalist Living Room",
    location: "Karachi, Pakistan",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Modern Japandi Kitchen",
    location: "Lahore, Pakistan",
    image: "https://i.pinimg.com/1200x/7a/61/1e/7a611eec5294e0da1329af952484966b.jpg",
  },
  {
    id: 3,
    title: "Luxury Penthouse Bedroom",
    location: "Islamabad, Pakistan",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Sleek Executive Office",
    location: "Dubai, UAE",
    image: "https://i.pinimg.com/webp85/1200x/7b/93/09/7b9309520b2dae6a661ae09d711b54c1.webp",
  },
  {
    id: 5,
    title: "Sleek Executive Office",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  },
];

export default function ProjectCarousel() {
  const scrollRef = useRef(null);

  // Buttons ke liye direct CSS scroll logic (Bina kisi state calculation ke)
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Agar left dabayein to ek card jitna peeche jaye, warna aage jaye
      const scrollTo = direction === "left" 
        ? scrollLeft - (clientWidth / 2) 
        : scrollLeft + (clientWidth / 2);
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-15  bg-slate-50 overflow-hidden w-full px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="sm:flex justify-between items-end  border-gray-300 mb-15">
          <div>
            <span className="font-poppins text-xs font-semibold tracking-widest text-neutral-400  uppercase">Our Portfolio</span>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold text-slate-900 mt-2">Featured Projects</h2>
          </div>
          
          {/* Working Navigation Arrows */}
          <div className="hidden sm:flex gap-3">
            <button 
              onClick={() => scroll("left")}
              className="p-3 border border-slate-300 rounded-full hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors duration-300 text-slate-800"
            >
              <FiArrowLeft className="text-xl" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="p-3 border border-slate-300 rounded-full hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors duration-300 text-slate-800"
            >
              <FiArrowRight className="text-xl" />
            </button>
          </div>
        </div>

        {/* Carousel Slider Window (Fixed with Scroll Snap) */}
        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth w-full pb-6"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }} // Scrollbar ko chupati hai
        >
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="w-[80vw] sm:w-[350px] md:w-[450px] shrink-0 snap-start group cursor-pointer"
            >
              {/* Image Wrapper */}
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-slate-200 relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-300" />
              </div>

              {/* Project Details */}
              <div className="mt-4">
                <h3 className="font-poppin text-xl font-semibold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {project.title}
                </h3>
                <p className="font-poppins text-xs md:text-sm text-slate-500 mt-1">
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}