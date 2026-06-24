"use client";
import { useRef, useEffect, useState } from "react";
import { client } from '@/sanity/lib/client';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export default function ProjectCarousel() {
  const scrollRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedProjects() {
      try {
        // Limit set to 5 projects so the 6th card is always our "See More" canvas
        const query = `*[_type == "project"] | order(_createdAt desc)[0...5] {
          title,
          "slug": slug.current,
          "location": client,
          "image": mainImage.asset->url
        }`;
        const data = await client.fetch(query);
        setProjects(data);
      } catch (error) {
        console.error("Carousel fetch error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFeaturedProjects();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left"
        ? scrollLeft - (clientWidth / 2)
        : scrollLeft + (clientWidth / 2);

      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  // 1. SKELETON LOADING CAROUSEL STATE
  if (loading) {
    return (
      <section className="py-16 bg-[#FAF8F5] overflow-hidden w-full px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header Skeleton */}
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-3 w-1/3">
              <div className="h-3 w-20 bg-neutral-200 rounded animate-pulse" />
              <div className="h-8 w-full bg-neutral-200 rounded animate-pulse" />
            </div>
            <div className="hidden sm:flex gap-3">
              <div className="w-12 h-12 rounded-full bg-neutral-200 animate-pulse" />
              <div className="w-12 h-12 rounded-full bg-neutral-200 animate-pulse" />
            </div>
          </div>
          {/* Horizontal Grid Cards Skeleton */}
          <div className="flex gap-6 md:gap-8 overflow-x-hidden pb-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-[80vw] sm:w-[350px] md:w-[450px] shrink-0 space-y-4">
                <div className="w-full aspect-[4/3] bg-neutral-200 rounded-2xl animate-pulse" />
                <div className="space-y-2">
                  <div className="h-5 w-2/3 bg-neutral-200 rounded animate-pulse" />
                  <div className="h-3 w-1/4 bg-neutral-200 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (projects.length === 0) return null;

  return (
    <section className="py-16 bg-[#FAF8F5] overflow-hidden w-full px-4 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="sm:flex justify-between items-end mb-12">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block">
              Our Portfolio
            </span>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight font-poppins text-neutral-900 m-0 mt-2">
              Featured Projects
            </h2>
          </div>

          {/* Navigation Controllers */}
          <div className="hidden sm:flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-3 border border-neutral-300 rounded-full hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors duration-300 text-neutral-800 cursor-pointer"
            >
              <FiArrowLeft className="text-lg" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 border border-neutral-300 rounded-full hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors duration-300 text-slate-800 cursor-pointer"
            >
              <FiArrowRight className="text-lg" />
            </button>
          </div>
        </div>

        {/* Slidable Carousel Row */}
        <div
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth w-full pb-6 items-start"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Dynamic Project Cards Loop */}
          {projects.map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.slug}
              className="w-[80vw] sm:w-[350px] md:w-[450px] shrink-0 snap-start group block no-underline"
            >
              {/* Media Asset Frame */}
              <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-neutral-100 relative w-full">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 450px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400 font-light">
                    No Image Provided
                  </div>
                )}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* Fixed-Height Typography Details (Prevents uneven alignment) */}
              {/* Fixed-Height Typography Details with secure ... (ellipsis) truncation */}
              <div className="mt-4 text-left">
                <h3 className="text-lg md:text-xl font-medium tracking-wide text-neutral-900 group-hover:text-amber-900 transition-colors duration-300 m-0 font-poppins min-h-[56px] line-clamp-2 overflow-hidden text-ellipsis leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 font-light tracking-wide mt-1 m-0">
                  {project.location || "Bespoke Architecture"}
                </p>
              </div>
            </Link>
          ))}

          {/* "See More" Custom Redirection Trigger Card */}
          <Link
            href="/projects"
            className="w-[60vw] sm:w-[280px] md:w-[320px] shrink-0 snap-start group block no-underline"
          >
            <div className="overflow-hidden rounded-2xl aspect-[4/3] border border-dashed border-neutral-300 bg-neutral-50/50 flex flex-col justify-center items-center transition-all duration-500 hover:bg-neutral-100 hover:border-neutral-900 relative p-6">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="p-4 rounded-full border border-neutral-200 bg-white group-hover:bg-neutral-900 group-hover:text-white group-hover:border-neutral-900 transition-all duration-500">
                  <FiArrowRight className="text-xl transform group-hover:translate-x-0.5 transition-transform" />
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-medium tracking-wide text-neutral-900 m-0">
                    View All Projects
                  </h4>
                  <p className="text-[11px] text-neutral-400 uppercase tracking-widest m-0">
                    Explore Full Portfolio
                  </p>
                </div>
              </div>
            </div>

            {/* Matching Hidden Spacing Box to keep row unified */}
            <div className="mt-4 opacity-0 select-none">
              <h3 className="text-lg md:text-xl font-serif min-h-[56px] leading-snug">Placeholder</h3>
              <p className="text-xs sm:text-sm mt-1">Placeholder</p>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}