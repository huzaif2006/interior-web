import { client } from '@/sanity/lib/client'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// 1. Next.js ko batana ke yeh page dynamic data uthayega (Build error fix)
export const dynamic = 'force-dynamic'

async function getSingleProject(slug) {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    title,
    client,
    category,
    description,
    "mainImage": mainImage.asset->url,
    "gallery": gallery[].asset->url
  }`
  
  // Safe fetch check
  try {
    return await client.fetch(query, { slug })
  } catch (error) {
    console.error("Sanity fetch error:", error)
    return null
  }
}

export default async function ProjectDetailPage({ params }) {
  // Next.js 15 safe dynamic params handling
  const resolvedParams = await params
  const slug = resolvedParams?.slug

  if (!slug) {
    notFound()
  }

  const project = await getSingleProject(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] py-24 px-4 sm:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        
        {/* Minimal Navigation */}
        <div className="mb-20 text-center">
          <Link 
            href="/projects" 
            className="text-xs uppercase tracking-[0.25em] text-gray-400 hover:text-[#1a1a1a] transition-colors duration-300 no-underline inline-block border-b border-transparent hover:border-[#1a1a1a] pb-1"
          >
            ← Back to Projects
          </Link>
        </div>

        {/* Editorial Narrative Section */}
        <div className="text-center max-w-2xl mx-auto space-y-6 mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-800 font-semibold block">
            {project.category || 'Bespoke Architecture'}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight font-serif text-[#1a1a1a] leading-tight m-0">
            {project.title}
          </h1>
          {project.client && (
            <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 m-0">
              Project for: <span className="text-[#1a1a1a] font-medium">{project.client}</span>
            </p>
          )}
          {project.description && (
            <p className="text-sm md:text-base text-gray-600 font-light leading-relaxed tracking-wide pt-4 max-w-xl mx-auto">
              {project.description}
            </p>
          )}
        </div>

        {/* Visual Lookbook Grid (Completely Uncropped) */}
        <div className="space-y-20">
          
          {/* 1. Main Hero Cover Canvas */}
          {project.mainImage && (
            <div className="w-full bg-[#f3f2ed] p-3 sm:p-6 border border-gray-100/50 flex justify-center">
              <img
                src={project.mainImage}
                alt={project.title}
                className="w-full h-auto max-h-[80vh] object-contain block shadow-sm"
              />
            </div>
          )}

          {/* 2. Secondary Dynamic Array Stack */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-20">
              {project.gallery.map((imgUrl, index) => {
                const isEven = index % 2 === 0
                return (
                  <div 
                    key={index} 
                    className={`w-full bg-[#f3f2ed] p-3 sm:p-6 border border-gray-100/50 flex justify-center ${
                      isEven ? 'max-w-4xl mx-auto' : 'w-full'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} lookbook detail ${index + 1}`}
                      className="w-full h-auto max-h-[80vh] object-contain block"
                    />
                  </div>
                )
              })}
            </div>
          )}

        </div>

      </div>
    </main>
  )
}