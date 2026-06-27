import Abouthero from "@/components/widgets/about/Abouthero"
import FounderSection from "@/components/widgets/about/Founderintro"
import PhilosophySection from "@/components/widgets/about/Philosophys"
import AboutGallery from "@/components/widgets/about/Aboutgallery"

export const metadata = { 
  title: "Our Philosophy & Team",
  description: "Learn about Mono Space Studio's journey. We are a team of visionary architects and interior designers dedicated to creating silent, minimalist, and functional spaces.",
  keywords: ["About Mono Space Studio", "Minimalist Architects Pakistan", "Luxury Design Philosophy", "Modern Architecture Team"],
};

const AboutPage = () => {
  return (
    <main className="w-full min-h-screen bg-[#faf9f6]">
      <Abouthero/>
      <FounderSection/>
      <PhilosophySection/>
      <AboutGallery/>
    </main>
  )
}

export default AboutPage