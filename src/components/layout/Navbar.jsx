"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import MobileNavbar from "./Sidebar";
import Link from "next/link";

const Navbar = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/" || pathname === "/about";

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isHomePage) return;

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const shouldBeWhite = !isHomePage || isScrolled;

  return (
    <motion.header
      className={`${isHomePage ? "fixed" : "sticky"} top-0 left-0 z-40 w-full `}
      initial={{ opacity: 0, y: -20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        backgroundColor: shouldBeWhite ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
        boxShadow: shouldBeWhite ? "0 4px 6px -1px rgb(0 0 0 / 0.05)" : "0 0px 0px rgb(0 0 0 / 0)"
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {/* justify-between humne barqarar rakha hai taake mobile menu right side par hi rahe */}
      <nav className="w-full flex justify-between items-center px-[5%] py-4 font-poppins">
        
        {/* Left Container: Logo and Links together */}
        <div className="flex items-center gap-16">
          
          {/*========== Logo (Left Side) ======= */}
          <Link href="/" className="text-3xl md:text-4xl font-bold shrink-0">
            <img 
              src="/logo1.webp" 
              alt="Mono Space Studio logo" 
              width={60} 
              className={`transition-all duration-300 ${shouldBeWhite ? "brightness-0" : ""} `} 
            />
          </Link>

          {/* ======== All Navlinks merged with perfect uniform gap ===== */}
          <ul className={`hidden lg:flex items-center gap-11 transition-colors duration-300 ${shouldBeWhite ? "text-neutral-800" : "text-white"}`}>
            <li>
              <Link href="/about" className="text-[15px] font-medium tracking-wide">
                ABOUT US
              </Link>
            </li>
            <li>
              <Link href="/projects" className="text-[15px] font-medium tracking-wide">
                PROJECTS
              </Link>
            </li>
            <li>
              <Link href="/stages" className="text-[15px] font-medium tracking-wide">
                STAGES OF WORK
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-[15px] font-medium tracking-wide">
                SERVICES
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-[15px] font-medium tracking-wide">
                BLOG
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-[15px] font-medium tracking-wide">
                CONTACT US
              </Link>
            </li>
          </ul>

        </div>

        {/* Mobile Navigation Trigger (Stays on the right side automatically) */}
        <MobileNavbar isScrolled={shouldBeWhite} />
      </nav>
    </motion.header>
  );
};

export default Navbar;