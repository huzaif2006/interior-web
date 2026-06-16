"use client";
import { motion } from "framer-motion";
import { BiCompass } from "react-icons/bi"; // Full Home Design ke liye compass type icon
import { LuLayoutGrid, LuMonitorSmartphone } from "react-icons/lu"; // Space Planning aur Online Consultation ke liye

// 1. Parent (Abba) Variant - Jo cards ko staggered entry dega
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Har card 0.2s ke gap se aayega
    },
  },
};

// 2. Header (Title + Subtitle) Variant
const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

// 3. Card Entry Variant
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 14 }
  },
};

const Expertise = () => {
  const expertiseData = [
    {
      id: 1,
      title: "Full Home Design",
      desc: "A comprehensive journey from initial architectural concepts to the final placement of art and accessories.",
      icon: <BiCompass className="w-7 h-7 text-[#b8956c]" />, // Light brown tone icon
    },
    {
      id: 2,
      title: "Space Planning",
      desc: "Optimizing flow and functionality through meticulous layout design and custom cabinetry solutions.",
      icon: <LuLayoutGrid className="w-7 h-7 text-[#b8956c]" />,
    },
    {
      id: 3,
      title: "Online Consultation",
      desc: "Professional design guidance delivered virtually, including mood boards and curated shopping lists.",
      icon: <LuMonitorSmartphone className="w-7 h-7 text-[#b8956c]" />,
    },
  ];

  return (
    <section className="w-full bg-[#f2ebd9]/20 py-24 px-[8%] md:px-[10%] flex justify-center items-center select-none">
      <div className="max-w-7xl w-full flex flex-col gap-y-12">

        {/* ======== Header Section (Title + Subtitle) ======== */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full border-b border-neutral-800/20 pb-8 text-left"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-neutral-400 font-semibold block mb-2">
            OUR EXPERTISE
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-neutral-800 tracking-wide">
            Tailored Solutions
          </h2>
        </motion.div>

        {/* ======== Cards Grid Container (Parent) ======== */}
        {/* Mobile par 1 column, Tablet par 2, aur Desktop par 3 columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {expertiseData.map((item) => (

            /* Individual Card (Child) */
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{
                scale: 1.02,


              }}
              transition={{ duration: 0.3 }} // Hover par card smoothly upar uthega aur halki si shadow aayegi
              className="bg-white p-8 md:p-10 flex flex-col items-start gap-y-5 rounded-lg transition-shadow shadow-md duration-300  border border-neutral-100/50"
            >
              {/* Icon */}
              <div className="mb-2">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-poppins  font-semibold text-neutral-800 tracking-wide">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-[15px] text-neutral-500 leading-relaxed  min-h-[72px]">
                {item.desc}
              </p>

             
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Expertise;