"use client";
import { motion } from "framer-motion";
import MobileNavbar from "./Sidebar";

const Navbar = () => {
  return (
    <motion.header
      className="fixed  z-40 w-full "
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className=" w-full flex justify-between items-center px-[5%] py-4  text-white">
        {/* ========navlinks left ===== */}
        <ul className="hidden md:flex gap-11  ">
          <li>
            <a href="" className="text-[15px] font-medium">
              ABOUT US
            </a>
          </li>
          <li>
            <a href="" className="text-[15px] font-medium">
              PROJECTS
            </a>
          </li>
          <li>
            <a href="" className="text-[15px] font-medium">
              STAGES OF WORK
            </a>
          </li>
        </ul>

        {/*========== logo======= */}
        <a href="" className="text-4xl font-bold">
          <img src="/logo1.webp" alt="" width={60} />
        </a>

        {/*======== navlinks right========== */}
        <ul className="hidden md:flex gap-12">
          <li>
            <a href="" className="text-[15px] font-medium">
              SERVICES
            </a>
          </li>
          <li>
            <a href="" className="text-[15px] font-medium">
              BLOG
            </a>
          </li>
          <li>
            <a href="" className="text-[15px] font-medium">
              CONTACT US
            </a>
          </li>
        </ul>
      </nav>

      {/* mobile navigation */}

      <MobileNavbar />
    </motion.header>
  );
};

export default Navbar;
