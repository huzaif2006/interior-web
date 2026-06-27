
import Faqs from "@/components/widgets/services/Faqs";
import ServiceCard from "@/components/widgets/services/Servicecards";
import ServiceHeader from "@/components/widgets/services/Serviceheader";

export const metadata = {
  title: "Luxury Architecture & Interior Design Services",
  description: "From turnkey residential interiors to global architectural planning, discover our premium services tailored for modern minimalist luxury living.",
  keywords: ["Mono Space Studio Services","Interior Design Services Pakistan", "Turnkey Architectural Solutions", "Residential Space Planning", "Commercial Design Consultants"],
};



export default function ServicesPage() {
  // Yeh data server par hi rahega
  const services = [
    {
      title: "Full Interior Architecture",
      description: "A comprehensive end-to-end service for new builds and major renovations. We handle everything from spatial planning to technical specifications.",
      includes: [
        "Spatial Planning & Layouts",
        "3D Architectural Visualizations",
        "Material & Finish Specifications",
        "On-site Project Coordination"
      ],
      image: "https://i.pinimg.com/736x/b5/e4/fc/b5e4fcfae3bb2c0a198c8900b4432037.jpg",
      isReversed: false
    },
    {
      title: "Furniture & Curated Styling",
      description: "Elevating existing spaces through meticulous selection of bespoke furniture, lighting, and art that reflects your personal identity.",
      includes: [
        "Bespoke Furniture Design",
        "Lighting & Textile Selection",
        "Art Curation & Placement",
        "Installation & White-Glove Styling"
      ],
      image: "https://i.pinimg.com/1200x/27/8a/22/278a22900e314b4517f8247a1aaf151b.jpg",
      isReversed: true
    },
    {
      title: "Virtual Design Advisory",
      description: "Remote professional guidance for homeowners who seek our aesthetic but wish to manage the implementation themselves.",
      includes: [
        "1-on-1 Video Consultation",
        "Concept Mood Boards",
        "Shopping List with Vendor Links",
        "Paint & Finish Guide"
      ],
      image: "https://i.pinimg.com/736x/d1/ee/d7/d1eed716636e0770a1d1686c0d659e93.jpg",
      isReversed: false
    }
  ];

  const faqs = [
    {
      q: "What is the typical timeline for a full renovation?",
      a: "A full interior architecture project typically takes 4 to 6 months, depending on the scale and complexity of the structure. This includes conceptual design, technical drawings, and site supervision phases."
    },
    {
      q: "Do you work outside of metropolitan areas?",
      a: "Yes, we undertake projects nationwide. For projects outside metropolitan regions, initial consultations are held virtually, followed by scheduled on-site visits during critical execution phases."
    },
    {
      q: "Can I request specific brands or artisans?",
      a: "Absolutely. We routinely collaborate with premium local artisans and international design houses to deliver entirely bespoke objects and finishes tailored to your identity."
    },
    {
      q: "How is the billing structured?",
      a: "Our billing is transparently structured into stages: a dynamic design retainer fee, followed by milestone-based payments linked to deliverables like construction documentation and site handovers."
    }
  ];

  return (
    <main className="bg-[#FAF8F5] text-[#1A1A1A] font-poppins antialiased overflow-x-hidden">
      
      {/* Static Header */}
      <ServiceHeader
        title="What We Offer" 
        description="Tailored design services for your home. We translate your lifestyle into an architectural language of calm and precision." 
      />

      {/* Client Components used inside Server Page */}
      <section className="w-full">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </section>

      {/* Client Component carrying Server Data */}
      <Faqs faqs={faqs} />

    </main>
  );
}