"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function Faqs({ faqs }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="max-w-4xl mx-auto px-6 sm:px-8 md:px-12 py-20 md:py-32 border-t border-neutral-200/60">
      <div className="text-center space-y-2 mb-12 md:mb-16">
        <h2 className="text-2xl md:text-4xl font-bold mb-2 tracking-tight font-poppins text-neutral-900 m-0">
          Common Enquiries
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 font-light tracking-wide">
          Detailed answers to our most frequent questions about the design process.
        </p>
      </div>

      <div className="space-y-1 w-full">
        {faqs.map((faq, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={index} className="border-b border-neutral-200/80 py-4 md:py-5 text-left w-full">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center text-left text-xs sm:text-sm md:text-base font-medium tracking-wide text-neutral-900 font-poppins focus:outline-none py-2 cursor-pointer"
              >
                <span className="pr-4">{faq.q}</span>
                <span className="text-neutral-400 text-xs md:text-sm shrink-0">
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed tracking-wide pt-3 pb-2 m-0 max-w-3xl">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}