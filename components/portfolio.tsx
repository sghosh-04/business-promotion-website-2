"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const categories = ["All", "3D Printing", "3D Design", "Graphic Design", "Web Dev", "Software", "Social Media", "Video Editing"]

const projects = [
  { title: "Industrial Prototype", category: "3D Printing", image: "/images/portfolio-1.jpg" },
  { title: "Product Visualization", category: "3D Design", image: "/images/portfolio-2.jpg" },
  {
    title: "Brand Identity",
    category: "Graphic Design",
    image: "/images/d.jpg",
    images: [
      "/images/d.jpg",
      "/images/g.jpg",
      "/images/template .jpg",
    ],
  },
  { title: "E-commerce Platform", category: "Web Dev", image: "/images/portfolio-4.jpg" },
  { title: "Inventory System", category: "Software", image: "/images/portfolio-5.jpg" },
  { title: "Architectural Model", category: "3D Printing", image: "/images/portfolio-6.jpg" },
  { title: "Instagram Growth Campaign", category: "Social Media", image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800" },
  { title: "Corporate Brand Reel", category: "Video Editing", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800" },
]

function ProjectSlideshow({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="relative w-full h-full">
      {images.map((src, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0",
          )}
        >
          <Image src={src} alt={`Slide ${index + 1}`} fill className="object-cover" />
        </div>
      ))}
    </div>
  )
}

function LightboxGallery({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const validImages = images.filter((img) => img && img.trim() !== "")

  const next = () => setCurrentIndex((prev) => (prev + 1) % validImages.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + validImages.length) % validImages.length)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next()
      if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [validImages.length])

  if (validImages.length === 0) return null

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-full h-full">
        <Image
          src={validImages[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          fill
          className="object-contain"
          sizes="100vw"
          priority
        />
      </div>

      {validImages.length > 1 && (
        <>
          <button
            className="absolute left-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-50"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-50"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}
    </div>
  )
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const filteredProjects = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center max-w-2xl mx-auto mb-12 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          )}
        >
          <span className="tag mb-4">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4">
            Explore our diverse portfolio showcasing excellence across all service areas
          </p>
        </div>

        <div
          className={cn(
            "flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
          )}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category
                  ? "gradient-btn text-white"
                  : "bg-card border border-white/5 text-muted-foreground hover:text-foreground hover:border-white/10",
              )}
            >
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project, index) => (
            <div
              key={`${project.title}-${activeCategory}`}
              onClick={() => setSelectedProject(project)}
              className={cn(
                "group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer accent-card",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
              )}
              style={{ transitionDuration: "0.5s", transitionDelay: `${150 + index * 60}ms` }}
            >
              {project.images ? (
                <ProjectSlideshow images={project.images} />
              ) : (
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className={cn(
                    "z-0 transition-transform duration-500 group-hover:scale-105",
                    project.image.includes("TEMPLATE")
                      ? "object-contain bg-neutral-900 p-4"
                      : "object-cover",
                  )}
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                <span className="text-xs text-fuchsia-400 font-medium">{project.category}</span>
                <h3 className="text-base font-semibold text-foreground mt-1">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setSelectedProject(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-50"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <div
              className="relative w-full h-full max-w-7xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedProject.images ? (
                <LightboxGallery images={selectedProject.images} />
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={selectedProject.image || "/placeholder.svg"}
                    alt={selectedProject.title}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </div>
              )}

              <div className="absolute bottom-4 left-0 right-0 text-center text-white/90 pointer-events-none z-50">
                <h3 className="text-xl font-bold">{selectedProject.title}</h3>
                <p className="text-sm text-white/60">{selectedProject.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
