import ProjectCards from '@/components/widgets/project/Projectcards'
import CTASection from '@/components/widgets/home/Calltoaction'

export const metadata = {
  title: "Featured Architecture & Interior Design Portfolio",
  description: "Explore our curated collection of luxury residential and commercial design projects across Pakistan and globally. Witness minimalist design in motion.",
  keywords: ["Mono Space studio Projects","Interior Design Portfolio", "Modern Architecture Projects", "Luxury Home Design Islamabad", "Minimalist Interior Showcases"],
};

export default function ProjectsPage() {
  return (
    <main >
      <section className=" bg-[#fffbf1d2]/60 text-[#1a1a1a] py-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
        
        <div className=" max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight font-poppins mb-6 text-[#1a1a1a]">
            Our Work
          </h1>
          <p className="text-[#343333] text-sm md:text-base font-light tracking-wide leading-relaxed max-w-xl">
            Every project begins with listening. We craft bespoke architectural 
            interiors that balance functional precision with tactile warmth.
          </p>
        </div>
       
       
      </div>
      </section>
          <ProjectCards />
        <CTASection bgImage='https://i.pinimg.com/736x/fd/11/d3/fd11d31f642beb8b1d79d9b7f384c8b4.jpg'/>
    </main>
  )
}