export default function ServiceHeader({ title, description }) {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-16 md:pt-24 pb-12 md:pb-16 text-left">
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight font-poppins  text-neutral-900 leading-tight m-0">
        {title}
      </h1>
      <p className="text-xs sm:text-sm md:text-base text-neutral-500 font-normal leading-relaxed tracking-wide mt-4 max-w-xl">
        {description}
      </p>
    </section>
  );
}