"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const highlights = [
  "Cutting-edge technology expertise",
  "Human-centric design approach",
  "End-to-end project delivery",
  "Dedicated support & maintenance",
]

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div
            className={cn(
              "relative transition-all duration-700",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8",
            )}
          >
            <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
              <Image
                src="/creative-tech-team-working-modern-office-collabora.jpg"
                alt="Our team at work"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-fuchsia-500/20 rounded-xl -z-10" />
          </div>

          <div
            className={cn(
              "transition-all duration-700 delay-150",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8",
            )}
          >
            <span className="tag mb-4">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6 line-decoration inline-block pb-3">
              Transform ideas into <span className="gradient-text">reality</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              We are the tech artisans at Aestix Visions & Technology — a creative consultancy helping businesses succeed
              in digital transformation. From 3D printing to web development, we bring expertise and passion to every
              project.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our collective combines technical expertise with creative energy. We believe in building lasting
              partnerships that drive real results.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item, index) => (
                <li
                  key={index}
                  className={cn(
                    "flex items-center gap-3 text-foreground transition-all duration-500",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4",
                  )}
                  style={{ transitionDelay: `${300 + index * 60}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-fuchsia-500/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-fuchsia-400" />
                  </div>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Button className="gradient-btn text-white font-medium" onClick={scrollToContact}>
              <span className="relative z-10">Join the Collective</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
