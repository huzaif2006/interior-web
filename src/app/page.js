
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import BorderButton from '@/components/shared/Button'
import CallToAction from '@/components/widgets/Calltoaction'
import Expertise from '@/components/widgets/Expertise'
import Gallery from '@/components/widgets/Gallery'
import Hero from '@/components/widgets/Hero'
import ProjectCarousel from '@/components/widgets/ProjectCarousel'
import QuoteSection from '@/components/widgets/Quote'


const page = () => {
  return (
    <section>
    
      <Hero/>
      <QuoteSection/>
      <ProjectCarousel/>
      <Expertise/>
      <Gallery/>
      <CallToAction/>
     
     
      

      
     
      
      </section>
  )
}

export default page