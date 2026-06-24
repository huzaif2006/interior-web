"use client"

import { useEffect, useState } from 'react'
import { client } from '@/sanity/lib/client'
import Image from 'next/image'
import Link from 'next/link'

export default function ProjectCards() {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)

  const categories = [
    { title: 'ALL', value: 'ALL' },
    { title: 'Living Room', value: 'living-room' },
    { title: 'Bedroom', value: 'bedroom' },
    { title: 'Kitchen', value: 'kitchen' },
    { title: 'Office', value: 'office' },
    { title: 'Full Home', value: 'full-home' },
  ]

  useEffect(() => {
    async function fetchProjects() {
      try {
        const query = `*[_type == "project"] | order(_createdAt desc) {
          title,
          "slug": slug.current,
          client,
          category,
          "mainImage": mainImage.asset->url
        }`
        const data = await client.fetch(query)
        setProjects(data)
        setFilteredProjects(data)
      } catch (error) {
        console.error("Error fetching projects from Sanity:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  const handleFilterChange = (categoryValue) => {
    setActiveFilter(categoryValue)
    
    if (categoryValue === 'ALL') {
      setFilteredProjects(projects)
    } else {
      const filtered = projects.filter((project) => {
        const sanityCategory = project.category ? String(project.category).trim().toLowerCase() : ''
        const targetValue = String(categoryValue).trim().toLowerCase()
        return sanityCategory === targetValue
      })
      setFilteredProjects(filtered)
    }
  }

  const getCategoryDisplayTitle = (slugValue) => {
    const found = categories.find(cat => cat.value === slugValue)
    return found ? found.title : 'Interior Design'
  }

  // --- 1. SKELETON LOADING STATE FOR CARDS ---
  if (loading) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Skeleton Filters */}
        <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-4 border-b border-gray-200 pb-6 mb-12">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-4 w-16 bg-neutral-200 rounded animate-pulse" />
          ))}
        </div>

        {/* Skeleton Grid Layout matching 3-columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              {/* Media Card Area Skeleton */}
              <div className="w-full aspect-[4/3] bg-neutral-200 rounded-sm animate-pulse" />
              {/* Text Meta Lines Skeleton */}
              <div className="space-y-2 text-left">
                <div className="h-5 w-3/4 bg-neutral-200 rounded animate-pulse" />
                <div className="h-3 w-1/4 bg-neutral-200 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (projects.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 text-gray-500 font-light">
        No projects found.
      </div>
    )
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 clear-both block">
      
      {/* Category Navigation Filters */}
      <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-4 border-b border-gray-200 pb-6 mb-12 text-xs tracking-[0.2em]">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleFilterChange(cat.value)}
            className={`uppercase font-medium transition-all duration-300 relative pb-2 bg-transparent border-none cursor-pointer outline-none ${
              activeFilter === cat.value 
                ? 'text-amber-800 font-semibold' 
                : 'text-gray-400 hover:text-[#1a1a1a]'
            }`}
          >
            {cat.title}
            {activeFilter === cat.value && (
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-800 transition-all"></span>
            )}
          </button>
        ))}
      </div>

      {/* Projects Grid Container */}
      {filteredProjects.length === 0 ? (
        <div className="w-full text-center py-12 text-gray-400 font-light">
          There is no project in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredProjects.map((project) => (
            <Link 
              href={`/projects/${project.slug}`} 
              key={project.slug}
              className="group block overflow-hidden no-underline"
            >
              {/* Media Asset Layer with Zoom Effect */}
              <div className="relative w-full aspect-[4/3] bg-gray-50 overflow-hidden mb-5">
                {project.mainImage ? (
                  <Image 
                    src={project.mainImage} 
                    alt={project.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100 text-sm font-light">
                    No Image Available
                  </div>
                )}
              </div>

              {/* Metadata Cluster with Smooth Color Transition */}
              <div className="space-y-1 text-left">
                <h2 className="text-xl font-light tracking-wide text-[#1a1a1a] group-hover:text-amber-800 transition-colors duration-300 m-0">
                  {project.title}
                </h2>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 block font-medium">
                  {getCategoryDisplayTitle(project.category)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}