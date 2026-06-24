export default function ProcessTimeline() {
  const steps = ["Discovery", "Concept", "Design", "Curation", "Execution"];

  return (
    <section className="max-w-5xl mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-12">
      {/* Dynamic Main Heading */}
      <div className="text-center space-y-3 mb-16 md:mb-24">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight font-popins text-neutral-900 leading-tight m-0">
          How We Work
        </h1>
        <p className="text-xs sm:text-[16px] text-neutral-500 font-light tracking-wide">
          A clear, calm journey from first conversations to final reveal.
        </p>
      </div>

      {/* Progress Line Dot Indicators (Hidden on small mobile screens for neatness) */}
      <div className="hidden sm:flex items-center justify-between relative w-full px-4">
        {/* Horizontal Background Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-neutral-200 -translate-y-1/2 z-0" />
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center relative z-10 bg-[#FAF8F5] px-4">
            <div className="w-2 h-2 rounded-full bg-neutral-700 mb-3" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-900 font-medium">
              {step}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}