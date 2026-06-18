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
      /*  Yahan dynamic position lagayi hai: Home par 'fixed' aur baqi sab par 'sticky' */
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
      <nav className="w-full flex justify-between items-center px-[5%] py-4 ">
        
        {/* ======== navlinks left ===== */}
        <ul className={`hidden md:flex gap-11 transition-colors duration-300 ${shouldBeWhite ? "text-neutral-800" : "text-white"}`}>
          <li>
            <Link href="/about" className="text-[15px] font-medium ">
              ABOUT US
            </Link>
          </li>
          <li>
            <Link href="/projects" className="text-[15px] font-medium ">
              PROJECTS
            </Link>
          </li>
          <li>
            <Link href="/stages" className="text-[15px] font-medium ">
              STAGES OF WORK
            </Link>
          </li>
        </ul>

        {/*========== logo======= */}
        <Link href="/" className=" text-3xl md:text-4xl font-bold">
          <img 
            src="/logo1.webp" 
            alt="Logo" 
            width={60} 
            className={`transition-all duration-300  ${shouldBeWhite ? "brightness-0" : ""} `} 
          />
        </Link>

        {/*======== navlinks right========== */}
        <ul className={`hidden md:flex gap-12 transition-colors duration-300 ${shouldBeWhite ? "text-neutral-800" : "text-white"}`}>
          <li>
            <Link href="/services" className="text-[15px] font-medium hover:opacity-80">
              SERVICES
            </Link>
          </li>
          <li>
            <Link href="/blog" className="text-[15px] font-medium ">
              BLOG
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-[15px] font-medium ">
              CONTACT US
            </Link>
          </li>
        </ul>

        {/* mobile navigation */}
        <MobileNavbar isScrolled={shouldBeWhite} />
      </nav>
    </motion.header>
  );
};

export default Navbar;