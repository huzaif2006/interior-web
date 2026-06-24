"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function ContactFormSection() {
  const [status, setStatus] = useState("");

  // 1. Apne Social Media Links Yahan Dalein
  const socialLinks = {
    INSTAGRAM: "https://www.instagram.com/mono.space.studio?utm_source=qr&igsh=MXM4MDk0bGN2d3I3MQ%3D%3D",
    FACEBOOK: "https://facebook.com/yourpage",
    LINKEDIN: "https://www.linkedin.com/company/mono-space-studio/",
    WHATSAPP: "https://wa.me/message/63WQHUOLU6UUO1", 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);

    try {
      // 2. Formspree ka link ".env.local" se aayega, ya phir nichay direct "YOUR_FORMSPREE_ID" ki jagah daal dein
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ;
      
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  // Common Animation Settings
  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 bg-[#FAF8F5] font-poppins">
      
      {/* Top Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl space-y-4 mb-16 md:mb-24"
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight m-0 font-poppins">
          Let's Talk About Your Home
        </h1>
        <p className="text-xs sm:text-sm text-neutral-700 font-normal leading-relaxed tracking-wide max-w-xl font-poppins">
          We'd love to hear about your space and your vision for it. Whether you're planning a full renovation or seeking architectural guidance, let's start the conversation.
        </p>
      </motion.div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        
        {/* Left Side Info Blocks */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-10 text-left"
        >
          {/* Inquiries */}
          <motion.div variants={fadeInUp} className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block font-poppins">Inquiries</span>
            <p className="text-xs sm:text-sm text-neutral-800 font-normal tracking-wide m-0 font-poppins">
              monospace.studio.contact@gmail.com
            </p>
            <p className="text-xs sm:text-sm text-neutral-800 font-normal tracking-wide m-0 font-poppins">
              +92 346 2956749
            </p>
          </motion.div>

          {/* Socials / Follow Links */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block font-poppins">Follow</span>
            <div className="flex flex-col space-y-2">
              {Object.keys(socialLinks).map((social) => (
                <a 
                  key={social}
                  href={socialLinks[social]} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] font-medium text-neutral-800 hover:text-black transition-colors w-fit font-poppins"
                >
                  {social} 
                  <FiArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Animated Input Fields Form */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <form onSubmit={handleSubmit} className="space-y-10 text-left">
            
            {/* Row 1: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <motion.div variants={fadeInUp} className="flex flex-col space-y-2 relative">
                <label className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold font-poppins">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full bg-transparent border-b border-neutral-300/80 focus:border-neutral-900 focus:outline-none text-xs sm:text-[16px] py-2 font-normal text-neutral-800 transition-colors font-poppins"
                />
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-col space-y-2 relative">
                <label className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold font-poppins">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="w-full bg-transparent border-b border-neutral-300/80 focus:border-neutral-900 focus:outline-none text-xs sm:text-[16px] py-2 font-normal text-neutral-800 transition-colors font-poppins"
                />
              </motion.div>
            </div>

            {/* Row 2: Project Type */}
            <motion.div variants={fadeInUp} className="flex flex-col space-y-2 relative">
              <label className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold font-poppins">Project Type</label>
              <input 
                type="text" 
                name="project_type" 
                placeholder="e.g. Full Renovation, Styling Advisory"
                className="w-full bg-transparent border-b border-neutral-300/80 focus:border-neutral-900 focus:outline-none text-xs sm:text-[16px] py-2 font-normal text-neutral-800 placeholder-neutral-300 transition-colors font-poppins"
              />
            </motion.div>

            {/* Row 3: Message */}
            <motion.div variants={fadeInUp} className="flex flex-col space-y-2 relative">
              <label className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold font-poppins">Your Message</label>
              <textarea 
                name="message" 
                rows="4" 
                required 
                className="w-full bg-transparent border-b border-neutral-300/80 focus:border-neutral-900 focus:outline-none text-xs sm:text-[16px] py-2 font-normal text-neutral-800 resize-none transition-colors font-poppins"
              ></textarea>
            </motion.div>

            {/* Submit Button Block */}
            <motion.div variants={fadeInUp} className="pt-4 flex flex-col space-y-4">
              <motion.button 
                whileHover={{ scale: 0.995 }}
                whileTap={{ scale: 0.985 }}
                type="submit" 
                disabled={status === "sending"}
                className="w-full bg-[#2E2D2A] hover:bg-black text-[#FAF8F5] uppercase tracking-[0.2em] text-[10px] sm:text-xs font-semibold py-4 px-6 flex items-center justify-center gap-2 transition-colors duration-300 disabled:opacity-50 cursor-pointer font-poppins"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
                <FiArrowRight className="text-sm" />
              </motion.button>

              {/* Status Notifications */}
              {status === "success" && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs text-green-600 font-light tracking-wide m-0 font-poppins"
                >
                  Thank you! Your message has been sent successfully.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs text-red-500 font-light tracking-wide m-0 font-poppins"
                >
                  Something went wrong. Please try again.
                </motion.p>
              )}
            </motion.div>

          </form>
        </motion.div>

      </div>
    </section>
  );
}