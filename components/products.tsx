"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Monitor, Camera, Receipt, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const products = [
  {
    icon: Monitor,
    title: "Advanced Attendance System",
    subtitle: "Hardware & Software",
    description: "Complete attendance management with biometric integration and real-time tracking.",
    image: "/attendance-system-biometric-scanner-modern-tech.jpg",
    features: ["Biometric Integration", "Real-time Tracking", "Cloud Sync", "Reports"],
  },
  {
    icon: Camera,
    title: "Human Detection Software",
    subtitle: "IP Camera Integration",
    description: "Intelligent AI-powered human detection for IP cameras with advanced analytics.",
    image: "/security-camera-ai-detection-system-surveillance.jpg",
    features: ["AI Detection", "Real-time Alerts", "Multi-Camera", "Analytics"],
  },
  {
    icon: Receipt,
    title: "Billing Software",
    subtitle: "Business Solution",
    description: "Comprehensive billing and invoicing designed to streamline your operations.",
    image: "/billing-software-invoice-dashboard-modern-ui.jpg",
    features: ["Auto Invoicing", "Tax Calculation", "Payment Tracking", "Reports"],
  },
]

export function Products() {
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

    const cards = document.querySelectorAll("[data-product-card]")
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="products" className="py-24 md:py-32 bg-secondary relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="tag mb-4">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Exclusive <span className="gradient-text">Collection</span>
          </h2>
          <p className="text-muted-foreground mt-4">
            Ready-to-deploy software solutions designed to transform your business
          </p>
        </div>

        <div className="space-y-6">
          {products.map((product, index) => (
            <div
              key={index}
              data-product-card
              data-index={index}
              className={cn(
                "accent-card rounded-xl overflow-hidden group",
                visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
              )}
              style={{
                transitionDuration: "0.5s",
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className={cn("relative h-64 md:h-auto overflow-hidden", index % 2 === 1 && "md:order-2")}>
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/80 md:hidden" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-fuchsia-500/10 flex items-center justify-center">
                      <product.icon className="w-5 h-5 text-fuchsia-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{product.title}</h3>
                      <span className="text-xs text-fuchsia-400 font-medium">{product.subtitle}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-fit bg-transparent border-white/10 text-foreground hover:bg-white/5 hover:border-fuchsia-500/30 group/btn"
                    onClick={scrollToContact}
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
