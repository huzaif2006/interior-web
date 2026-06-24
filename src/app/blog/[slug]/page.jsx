import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

// Same Data Array to fetch items dynamically locally
const dummyBlogs = [
  {
    title: "The Evolution of Modern Minimalism in Urban Architecture",
    category: "Architecture",
    date: "June 20, 2026",
    readTime: "6 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/9e5745247970085.69e7379a4cfb8.jpg",
    slug: "evolution-of-modern-minimalism",
    content: "Minimalism is no longer just about empty white boxes. In 2026, urban architecture is embracing 'Warm Minimalism'—a design language that integrates natural light, textured timbers, and sustainable concrete. The goal is to create spaces that feel open yet deeply comforting. By focusing on raw material honesty and spatial flow, contemporary designers are building environments that improve mental well-being while respecting the planet's boundaries."
  },
  {
    title: "Understanding Japandi: The Balance of Japanese & Nordic Aesthetics",
    category: "Interior Design",
    date: "June 15, 2026",
    readTime: "4 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/f5444e246289515.69c17b214ddef.jpg",
    slug: "understanding-japandi-design",
    content: "Japandi design is the perfect marriage of two worlds: Scandinavian functionality (Lagom) and Japanese rustic minimalism (Wabi-Sabi). This aesthetic relies heavily on clean lines, neutral color palettes, natural materials, and deeply intentional craftsmanship. To implement this in your home, pair light-toned woods like oak or ash with darker, textured ceramic elements and low-profile furniture layouts."
  },
  {
    title: "Sourcing Sustainable Materials for Your Next Full Home Renovation",
    category: "Materials",
    date: "June 10, 2026",
    readTime: "5 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/dac0f2205195361.6828e576ddb4b.jpg",
    slug: "sourcing-sustainable-materials",
    content: "Luxury and sustainability are merging faster than ever. When planning a modern renovation, sourcing local, low-impact materials is key. Look for FSC-certified timbers, non-toxic water-based finishes, and quartz aggregates that recycle water during manufacturing. Investing in high-performance materials reduces long-term maintenance while drastically improving indoor air quality."
  },
  {
    title: "How to Optimize Smart Lighting in High-Ceiling Luxury Pentified Spaces",
    category: "Lighting",
    date: "May 28, 2026",
    readTime: "4 min read",
    image: "https://i.pinimg.com/1200x/19/fb/c1/19fbc1b441b923648e934ead72a8620f.jpg",
    slug: "optimize-smart-lighting-penthouses",
    content: "High ceilings offer breathtaking volume, but they can feel cold if not lit correctly. The secret lies in architectural lighting layers: ambient, task, and accent lighting. Utilize automated perimeter LED coves to wash walls with warm light, and pair them with architectural downlights featuring deep bezels to avoid glare. Smart sensors can automatically adjust temperatures from cool daylight to warm amber as evening approaches."
  }
];

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const blog = dummyBlogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-neutral-900 font-poppins antialiased py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Back to Blog Trigger Link */}
        <div className="mb-10">
          <Link 
            href="/blog" 
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-neutral-400 hover:text-black transition-colors duration-300 no-underline"
          >
            <FiArrowLeft className="text-sm transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Journal
          </Link>
        </div>

        {/* Article Meta Header Layout */}
        <div className="space-y-4 text-left mb-10">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] font-semibold text-neutral-400">
            <span className="text-neutral-900">{blog.category}</span>
            <span>•</span>
            <span>{blog.date}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium mb-2 tracking-tight text-neutral-900 leading-tight m-0">
            {blog.title}
          </h1>
          <p className="text-xs text-neutral-400 tracking-wide m-0">
            Estimated Reading Period: {blog.readTime}
          </p>
        </div>

        {/* Full Bleed Fluid Banner Image */}
        <div className="w-full aspect-[16/10] sm:aspect-[21/9] bg-neutral-100 rounded-2xl overflow-hidden relative mb-12 shadow-sm">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Narrative Article Body Content */}
        <article className="text-left max-w-2xl mx-auto">
          <p className="text-sm sm:text-base text-neutral-600 font-normal font-poppin leading-relaxed tracking-wide m-0 whitespace-pre-line">
            {blog.content}
          </p>
        </article>

      </div>
    </main>
  );
}