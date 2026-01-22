"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Printer, Box, Palette, Code, Globe, Share2, ArrowUpRight, Video } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Printer,
    title: "3D Printing",
    description: "Transform digital designs into tangible prototypes with precision manufacturing.",
    image: "/3d-printer-printing-colorful-object-modern-tech.jpg",
    badgeColor: "#ec4899",
    badgeEmissive: "#db2777",
  },
  {
    icon: Box,
    title: "3D Designing",
    description: "Create stunning 3D models for products, architecture, games, and visualization.",
    image: "/3d-modeling-software-design-rendering-colorful.jpg",
    badgeColor: "#f97316",
    badgeEmissive: "#ea580c",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Brand identity, marketing materials, and visually compelling creative assets.",
    image: "/graphic-design-creative-colorful-artwork-digital.jpg",
    badgeColor: "#8b5cf6",
    badgeEmissive: "#7c3aed",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Custom software solutions tailored to your business needs. Scalable and efficient.",
    image: "/software-development-coding-screen-dark-theme.jpg",
    badgeColor: "#06b6d4",
    badgeEmissive: "#0891b2",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive websites built with cutting-edge technologies.",
    image: "/web-development-modern-website-design-dark.jpg",
    badgeColor: "#10b981",
    badgeEmissive: "#059669",
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Strategic social media management to grow your online presence.",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    badgeColor: "#f43f5e",
    badgeEmissive: "#e11d48",
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing and post-production for engaging visual content.",
    image: "https://images.unsplash.com/photo-1574717432707-c67805683ceb?auto=format&fit=crop&q=80&w=800",
    video: "https://cdn.coverr.co/videos/coverr-editing-video-on-laptop-5387/1080p.mp4",
    badgeColor: "#eab308",
    badgeEmissive: "#ca8a04",
  },
]

function ServiceVideo({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.defaultMuted = true
      video.muted = true
      video.play().catch((err) => {
        if (err.name !== "AbortError") console.error("Video play failed", err)
      })
    }
  }, [])

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
    />
  )
}

export function Services() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1 },
    )

    const cards = document.querySelectorAll("[data-service-card]")
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="py-24 md:py-32 bg-background relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-16">
          <span className="tag mb-4">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 line-decoration inline-block pb-3">
            What we <span className="gradient-text">build</span>
          </h2>
          <p className="text-muted-foreground mt-6">
            Comprehensive solutions spanning every stage of your digital journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              data-service-card
              data-index={index}
              className={cn(
                "accent-card rounded-xl overflow-hidden cursor-pointer group relative",
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
              )}
              style={{
                transitionDuration: "0.5s",
                transitionDelay: `${index * 60}ms`,
              }}
            >
              {/* Image section */}
              <div className={cn("relative h-40 overflow-hidden", !service.video && "img-overlay")}>
                {service.video ? (
                  <ServiceVideo src={service.video} poster={service.image} />
                ) : (
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              {/* Content section */}
              <div className="p-5 relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-fuchsia-400" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
