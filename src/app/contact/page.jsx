import ContactFormSection from "@/components/widgets/contact/ContactFormSection";

export default function ContactPage() {
  return (
    <main className="bg-[#FAF8F5] text-[#1A1A1A] font-sans antialiased overflow-x-hidden">
      
      {/* Dynamic Working Form & Info Layer */}
      <ContactFormSection />

      {/* Full-width Black & White Editorial Banner at the bottom */}
      <div className="w-full h-[300px] sm:h-[450px] md:h-[550px] relative overflow-hidden border-t border-neutral-200">
        <img 
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1400&auto=format&fit=crop" 
          alt="Studio Architecture Context" 
          className="w-full h-full object-cover filter grayscale contrast-125 brightness-95"
        />
      </div>

    </main>
  );
}