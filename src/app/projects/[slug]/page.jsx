import { client } from '@/sanity/lib/client'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft } from 'react-icons/fi'
import Image from 'next/image'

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
  
  try {
    return await client.fetch(query, { slug })
  } catch (error) {
    console.error("Sanity fetch error:", error)
    return null
  }
}

export default async function ProjectDetailPage({ params }) {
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
    <main className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] font-sans antialiased selection:bg-neutral-900 selection:text-white">
      
      {/* Main Split Layout Container */}
      <div className="flex flex-col lg:flex-row min-h-screen">
        
        {/* LEFT COLUMN: Fixed / Sticky Information Sidebar */}
        <div className="w-full lg:w-[40%] p-6 sm:p-12 lg:p-16 flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen border-b lg:border-b-0 lg:border-r border-neutral-200 bg-[#fcfcfc] z-10">
          
          {/* Top Nav Link */}
          <div>
            <Link 
              href="/projects" 
              className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-neutral-400 hover:text-black transition-colors duration-300"
            >
              <FiArrowLeft className="text-sm transition-transform duration-300 group-hover:-translate-x-1" />
              Projects
            </Link>
          </div>

          {/* Core Metadata Narrative */}
          <div className="space-y-6 my-12 lg:my-0">
            <div className="space-y-2">
              <span className="text-[11px] font-bold tracking-[0.3em] text-neutral-400 uppercase block">
                {project.category || 'Bespoke Project'}
              </span>
              <h1 className="text-3xl md:text-5xl font-light tracking-tight text-neutral-900 leading-[1.15] font-serif">
                {project.title}
              </h1>
            </div>

            {project.description && (
              <p className="text-sm md:text-base text-neutral-600 font-light leading-relaxed tracking-wide pt-2 border-t border-neutral-100">
                {project.description}
              </p>
            )}
          </div>

          {/* Bottom Client Specs info */}
          <div className="pt-4">
            {project.client ? (
              <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                Commissioned by <br />
                <span className="text-neutral-900 font-medium block mt-1">{project.client}</span>
              </div>
            ) : (
              <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                Mono Space Studio <br />
                <span className="text-neutral-900 font-medium block mt-1">© 2026 Architectural Division</span>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Full-Bleed Continuous Image Lookbook */}
        <div className="w-full lg:w-[60%] p-4 sm:p-8 lg:p-16 space-y-12 sm:space-y-20 bg-[#fafaf9]">
          
          {/* 1. Main Cover Image - Set to auto-height container to avoid cropping */}
          {project.mainImage && (
            <div className="w-full bg-[#f4f3f0] p-4 sm:p-8 border border-neutral-200/40 rounded-xl flex justify-center group transition-all duration-500 hover:border-neutral-300/60">
              <div className="w-full relative aspect-[4/3] sm:aspect-[16/10] md:h-[75vh]">
                <Image
                  src={project.mainImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority // Main banner fast load ke liye
                  className="object-contain w-full h-full block shadow-sm transition-transform duration-700"
                />
              </div>
            </div>
          )}

          {/* 2. Gallery Flow Array */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-12 sm:space-y-20">
              {project.gallery.map((imgUrl, index) => (
                <div 
                  key={index} 
                  className="w-full bg-[#f4f3f0] p-4 sm:p-8 border border-neutral-200/40 rounded-xl flex justify-center group transition-all duration-500 hover:border-neutral-300/60"
                >
                  {/* Aspect mapping protects both portrait and landscape shots */}
                  <div className="w-full relative aspect-[4/3] sm:aspect-[16/10] md:h-[75vh]">
                    <Image
                      src={imgUrl}
                      alt={`${project.title} narrative detail ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-contain w-full h-full block transition-transform duration-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Padding Utility */}
          <div className="h-4 lg:hidden"></div>

        </div>

      </div>
    </main>
  )
}