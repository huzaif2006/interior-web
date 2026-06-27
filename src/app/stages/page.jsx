import ProcessTimeline from "@/components/widgets/stages/ProcessTimeline";
import ProcessStepCard from "@/components/widgets/stages/ProcessStepCard";
import CTASection from "@/components/widgets/home/Calltoaction";



export default function StagesOfWorkPage() {
  const processStages = [
    {
      number: "01",
      title: "Discovery & Consultation",
      description: "We begin with an in-depth conversation to understand your lifestyle, aesthetic preferences, and the specific functional requirements of your home. We explore your aspirations and establish the foundational vision for the project.",
      timeline: "1 - 2 Weeks",
      image: "https://i.pinimg.com/webp85/1200x/6d/7b/7b/6d7b7b4be125ca5f1166784e02a0a54e.webp",
      isReversed: false
    },
    {
      number: "02",
      title: "Conceptual Direction",
      description: "Our studio develops a comprehensive visual narrative. This phase includes mood boards, material palettes, and initial space planning to ensure the creative direction resonates with your personal sense of style.",
      timeline: "2 - 3 Weeks",
      image: "https://i.pinimg.com/webp85/736x/aa/ec/9c/aaec9c74ccb892431e9ed488a1c9cdd8.webp",
      isReversed: true
    },
    {
      number: "03",
      title: "Design Development",
      description: "Technical precision meets artistic details. We create detailed 3D renderings, floor plans, and elevation drawings. Every technical detail and lighting placement is meticulously planned and reviewed for approval.",
      timeline: "4 - 6 Weeks",
      image: "https://i.pinimg.com/webp85/736x/1c/2b/b2/1c2bb24563022d77722682be1fc52de5.webp",
      isReversed: false
    },
    {
      number: "04",
      title: "Curation & Procurement",
      description: "We handle the sourcing and ordering of all furniture, lighting, and bespoke pieces. Our studio manages an exclusive network of artisans and vendors to ensure every item meets our exacting standards for quality and craftsmanship.",
      timeline: "Ongoing",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
      isReversed: true
    },
    {
      number: "05",
      title: "Execution & Reveal",
      description: "The final transformation. We oversee white-glove delivery, art installation, and professional styling. We walk through every detail of your newly completed home, creating every element in harmony with your space.",
      timeline: "1 - 2 Days",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
      isReversed: false
    }
  ];

  return (
    <main className="bg-[#FAF8F5] text-[#1A1A1A] font-sans antialiased overflow-x-hidden">
      
      {/* Top Main Heading & Line Timeline */}
      <ProcessTimeline />

      {/* 50/50 Vertical Process Cards Section */}
      <section className="w-full border-b border-neutral-200/60">
        {processStages.map((stage, index) => (
          <ProcessStepCard key={index} step={stage} index={index} />
        ))}
      </section>
      <CTASection/>

    </main>
  );
}