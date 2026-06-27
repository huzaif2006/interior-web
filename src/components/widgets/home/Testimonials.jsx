"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    text: "Mono Space Studio transformed our Clifton penthouse into a calm, soulful sanctuary. Their approach to raw materials and light totally changed how we experience our home.",
    author: "Zainab Malik",
    role: "Seaview Penthouse | Karachi",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 2,
    text: "They don't just design layouts; they curate entire atmospheres. The team understood our global aesthetic and delivered a minimal workplace that keeps our creative team inspired.",
    author: "Marcus Vance",
    role: "Vance Media HQ | London",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 3,
    text: "The attention to clean lines and functional symmetry is outstanding. From the initial concepts down to the final execution in Gulberg, the transition was flawless.",
    author: "Hamza Rehman",
    role: "Bespoke Residence | Lahore",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 4,
    text: "Pure architectural poetry. They managed to bring our vision to life with complete clarity, creative precision, and a flawless minimal finish that leaves a lasting impression.",
    author: "Elena Rostova",
    role: "Private Villa Project | Milan",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="w-full bg-neutral-50/60 text-neutral-900 py-24 md:py-32 px-6 sm:px-[5%] font-poppins">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Headings aligned exactly like testi1.jpg */}
        <div className="text-center space-y-2">
          <span className="text-[11px] font-medium tracking-[0.25em] text-neutral-400 uppercase inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" /> Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-Poppins font-bold capitalize text-neutral-900 tracking-tight m-0">
            What Our Clients Say
          </h2>
        </div>

        {/* Main Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT SIDE: Big Visual Featured Card (Takes 4 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 relative rounded-2xl overflow-hidden bg-neutral-900 min-h-[400px] lg:min-h-full flex flex-col justify-end p-8 group shadow-sm"
          >
            {/* Background Image - Perfect for Interior Design Mood */}
            <img 
              src="https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/b0807a242539951.696f772b1f32a.jpg" 
              alt="Minimalist interior showcase by Mono Space Studio" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-103"
            />
            {/* Dark gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Content inside the image card */}
            <div className="relative z-10 space-y-6 text-left">
              <p className="text-base sm:text-lg text-white font-light leading-relaxed m-0">
                "Their execution process and curation of raw textures brought our vision to life seamlessly. Highly professional team."
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" 
                  alt="Portrait of Ayesha Khan, client of Mono Space Studio" 
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-sm font-semibold text-white m-0">Ayesha Khan</h4>
                  <p className="text-xs text-neutral-300 m-0">Creative Director | Islamabad</p>
                </div>
              </div>
            </div>

            {/* Large Decorative Quote Icon at Bottom Right */}
            <span className="absolute bottom-4 right-6 text-[80px] font-serif text-white/10 leading-none select-none pointer-events-none">
              ”
            </span>
          </motion.div>

          {/* RIGHT SIDE: 2x2 Mini Cards Grid (Takes 8 columns) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-100 flex flex-col justify-between space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
              >
                <div className="space-y-4 text-left">
                  {/* Five Star Icons */}
                  <div className="flex gap-1 text-emerald-800 text-sm select-none">
                    {"★".repeat(5)}
                  </div>
                  {/* Review Text */}
                  <p className="text-sm md:text-[14px] text-neutral-600 font-normal leading-relaxed m-0 line-clamp-4">
                    "{item.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-neutral-50">
                  <img 
                    src={item.avatar} 
                    alt={`Portrait of ${item.author}, client of Mono Space Studio`} 
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <h4 className="text-sm font-semibold text-neutral-900 m-0">{item.author}</h4>
                    <p className="text-xs text-neutral-400 m-0">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}