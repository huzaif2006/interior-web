import { client } from '@/sanity/lib/client'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getSingleProject(slug) {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    title,
    client,
    category,
    description,
    "mainImage": mainImage.asset->url,
    "gallery": gallery[].asset->url
  }`
  
  return await client.fetch(query, { slug })
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params
  const { slug } = resolvedParams

  if (!slug) {
    notFound()
  }

  const project = await getSingleProject(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-12">
          <Link 
            href="/projects" 
            className="text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-[#1a1a1a] transition-colors duration-300 no-underline"
          >
            ← Back to Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-amber-800 font-semibold block">
                {project.category || 'Bespoke Interior'}
              </span>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight font-poppins  text-[#1a1a1a] m-0 leading-tight">
                {project.title}
              </h1>
            </div>

            <div className="space-y-6 pt-4 border-t border-gray-200">
              {project.client && (
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 block mb-1">Client</span>
                  <p className="text-sm font-medium tracking-wide m-0">{project.client}</p>
                </div>
              )}
              {project.description && (
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gray-800 block mb-1">Concept</span>
                  <p className="text-xs text-gray-600 font-light leading-relaxed tracking-wide m-0">
                    {project.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-12">
            
            {project.mainImage && (
              <div className="w-full flex justify-center bg-[#f5f4f0] p-2 md:p-4 border border-gray-100">
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="w-full h-auto max-h-[75vh] object-contain block"
                />
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-12">
                {project.gallery.map((imgUrl, index) => (
                  <div key={index} className="w-full flex justify-center bg-[#f5f4f0] p-2 md:p-4 border border-gray-100">
                    <img
                      src={imgUrl}
                      alt={`${project.title} project view ${index + 1}`}
                      className="w-full h-auto max-h-[75vh] object-contain block"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </main>
  )
}