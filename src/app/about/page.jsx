

import Abouthero from "@/components/widgets/about/Abouthero"
import FounderSection from "@/components/widgets/about/Founderintro"
import PhilosophySection from "@/components/widgets/about/Philosophys"
import AboutGallery from "@/components/widgets/about/Aboutgallery"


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