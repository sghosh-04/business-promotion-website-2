"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WaveBackground } from "./wave-background"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY
        const rate = scrolled * 0.25
        heroRef.current.style.transform = `translate3d(0, ${rate}px, 0)`
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <WaveBackground />

      <div ref={heroRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-purple-950/20 to-background" />
      </div>

      <div className="absolute top-1/3 -left-32 w-64 h-64 bg-fuchsia-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 -right-32 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 backdrop-blur-sm mb-6 animate-fade-up cursor-pointer hover:bg-fuchsia-500/20 transition-colors">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
            </span>
            <span className="text-xs font-medium text-fuchsia-100">Limited Offer: Free First Consultation</span>
          </div>

          <div className="tag mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400" />
            Innovation Meets Creativity
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            Transform your vision into{" "}
            <span className="gradient-text line-decoration inline-block pb-2">digital reality</span>
          </h1>

          <p
            className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            We are Aestix Visions & Technology — a creative tech studio specializing in 3D printing, design, software
            development, and digital solutions that transform businesses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button
              size="lg"
              className="gradient-btn text-white font-medium px-8 group"
              onClick={() => scrollToSection("services")}
            >
              <span className="relative z-10 flex items-center">
                Explore Services
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-white/10 text-foreground hover:bg-white/5 hover:border-white/20"
              onClick={() => scrollToSection("portfolio")}
            >
              View Portfolio
            </Button>
          </div>

          <div
            className="flex flex-wrap gap-12 mt-16 pt-8 border-t border-white/10 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            {[
              { value: "150+", label: "Projects Delivered" },
              { value: "50+", label: "Happy Clients" },
              { value: "6", label: "Core Services" },
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="stat-number text-4xl md:text-5xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div
          className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => scrollToSection("about")}
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce-subtle" />
        </div>
      </div>
    </section>
  )
}
