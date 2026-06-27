import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";

export const metadata = {
  title: "Design Insights, Trends & Architecture Blog",
  description: "Read expert insights on minimalist interior design, material selection guides, and modern architectural trends in Pakistan and beyond.",
  keywords: ["Mono Space Studio Blogs","Interior Design Blog", "Architecture Trends 2026", "Minimalist Home Tips", "Modern Decor Guides"],
};

const dummyBlogs = [
  {
    id: "featured-1",
    title: "The Evolution of Modern Minimalism in Urban Architecture",
    excerpt: "How contemporary architects are shifting away from stark cold spaces toward warm, organic textures, natural light optimization, and emotional sustainable design principles.",
    category: "Architecture",
    date: "June 20, 2026",
    readTime: "6 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/9e5745247970085.69e7379a4cfb8.jpg",
    slug: "evolution-of-modern-minimalism",
    featured: true,
    content: "Minimalism is no longer just about empty white boxes. In 2026, urban architecture is embracing 'Warm Minimalism'—a design language that integrates natural light, textured timbers, and sustainable concrete. The goal is to create spaces that feel open yet deeply comforting. By focusing on raw material honesty and spatial flow, contemporary designers are building environments that improve mental well-being while respecting the planet's boundaries."
  },
  {
    id: "2",
    title: "Understanding Japandi: The Balance of Japanese & Nordic Aesthetics",
    excerpt: "Explore why the fusion of sleek Scandinavian functionality and rustic Japanese minimalism is dominating luxury spaces.",
    category: "Interior Design",
    date: "June 15, 2026",
    readTime: "4 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_webp/f5444e246289515.69c17b214ddef.jpg",
    slug: "understanding-japandi-design",
    content: "Japandi design is the perfect marriage of two worlds: Scandinavian functionality (Lagom) and Japanese rustic minimalism (Wabi-Sabi). This aesthetic relies heavily on clean lines, neutral color palettes, natural materials, and deeply intentional craftsmanship. To implement this in your home, pair light-toned woods like oak or ash with darker, textured ceramic elements and low-profile furniture layouts."
  },
  {
    id: "3",
    title: "Sourcing Sustainable Materials for Your Next Full Home Renovation",
    excerpt: "A comprehensive guide on choosing reclaimed wood, low-impact stones, and eco-friendly concrete sealants without losing premium aesthetics.",
    category: "Materials",
    date: "June 10, 2026",
    readTime: "5 min read",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/dac0f2205195361.6828e576ddb4b.jpg",
    slug: "sourcing-sustainable-materials",
    content: "Luxury and sustainability are merging faster than ever. When planning a modern renovation, sourcing local, low-impact materials is key. Look for FSC-certified timbers, non-toxic water-based finishes, and quartz aggregates that recycle water during manufacturing. Investing in high-performance materials reduces long-term maintenance while drastically improving indoor air quality."
  },
  {
    id: "4",
    title: "How to Optimize Smart Lighting in High-Ceiling Luxury Pentified Spaces",
    excerpt: "Architectural lighting layer guide to balancing natural daylight with hidden automation channels for moody ambient settings.",
    category: "Lighting",
    date: "May 28, 2026",
    readTime: "4 min read",
    image: "https://i.pinimg.com/1200x/19/fb/c1/19fbc1b441b923648e934ead72a8620f.jpg",
    slug: "optimize-smart-lighting-penthouses",
    content: "High ceilings offer breathtaking volume, but they can feel cold if not lit correctly. The secret lies in architectural lighting layers: ambient, task, and accent lighting. Utilize automated perimeter LED coves to wash walls with warm light, and pair them with architectural downlights featuring deep bezels to avoid glare. Smart sensors can automatically adjust temperatures from cool daylight to warm amber as evening approaches."
  }
];

export default function BlogPage() {
  const featuredPost = dummyBlogs.find(b => b.featured);
  const gridPosts = dummyBlogs.filter(b => !b.featured);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-neutral-900 font-poppins antialiased py-16 md:py-24 px-4 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-4 mb-16 md:mb-24 text-left">
          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold block">
            Journal & Insights
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight text-neutral-900 leading-tight m-0">
            Perspectives on Space
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed tracking-wide max-w-xl">
            A collective record of architectural thoughts, spatial guides, design philosophy, and material stories curated by Mono Space Studio.
          </p>
        </div>

        {/* 1. HERO FEATURED BLOG POST */}
        {featuredPost && (
          <div className="mb-20 md:mb-28 border-b border-neutral-200 pb-16">
            <Link href={`/blog/${featuredPost.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center no-underline">
              <div className="lg:col-span-7 overflow-hidden rounded-2xl aspect-[16/10] bg-neutral-100 relative w-full">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="lg:col-span-5 text-left space-y-4">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] font-medium text-neutral-400">
                  <span className="text-neutral-900">{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight leading-snug text-neutral-900  transition-colors duration-300 m-0">
                  {featuredPost.title}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed tracking-wide line-clamp-3 m-0">
                  {featuredPost.excerpt}
                </p>
                <div className="pt-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-800 group-hover:text-black">
                  Read Article 
                  <FiArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* 2. STANDARD GRID LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {gridPosts.map((blog) => (
            <Link 
              href={`/blog/${blog.slug}`}
              key={blog.id}
              className="group block no-underline text-left space-y-5"
            >
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-neutral-100 relative w-full">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.15em] font-medium text-neutral-400">
                  <span className="text-neutral-900">{blog.category}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>
                
                <h3 className="text-lg md:text-xl font-normal tracking-wide text-neutral-900  transition-colors duration-300 m-0 min-h-[56px] line-clamp-2 overflow-hidden text-ellipsis leading-snug">
                  {blog.title}
                </h3>

                <p className="text-xs text-neutral-500 font-light leading-relaxed tracking-wide line-clamp-2 m-0">
                  {blog.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}