
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import BorderButton from '@/components/shared/Button'
import CallToAction from '@/components/widgets/home/Calltoaction'
import Expertise from '@/components/widgets/home/Expertise'
import Gallery from '@/components/widgets/home/Gallery'
import Hero from '@/components/widgets/home/Hero'
import ProjectCarousel from '@/components/widgets/home/ProjectCarousel'
import QuoteSection from '@/components/widgets/home/Quote'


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