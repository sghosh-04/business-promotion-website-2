"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Send, Mail, MapPin, Instagram, CheckCircle2, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  })
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // NOTE: To receive emails, sign up at https://formspree.io/ and replace 'YOUR_FORM_ID' with your actual form ID
      const response = await fetch("https://formspree.io/f/xwvvdgry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFormData({ name: "", email: "", organization: "", message: "" })
      } else {
        console.error("Form submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setIsSuccess(false), 5000)
    }
  }

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+91 8100398136", href: "tel:+918100398136" },
    { icon: Mail, label: "Email", value: "aestix05@gmail.com", href: "mailto:aestix05@gmail.com" },
    { icon: Instagram, label: "Instagram", value: "@aestix.vision", href: "https://instagram.com/aestix.vision" },
    { icon: MapPin, label: "Location", value: "Kolkata, West Bengal", href: "https://maps.google.com/?q=Kolkata,+West+Bengal" },
  ]

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div
            className={cn(
              "transition-all duration-700",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8",
            )}
          >
            <span className="tag mb-4">Contact</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4 line-decoration inline-block pb-3">
              Let's <span className="gradient-text">connect</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              Have a project in mind? Let's discuss how we can help bring your vision to life.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-4 transition-all duration-500 group",
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4",
                  )}
                  style={{ transitionDelay: `${200 + index * 60}ms` }}
                >
                  <div className="w-11 h-11 rounded-xl bg-fuchsia-500/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-fuchsia-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-foreground hover:text-fuchsia-400 transition-colors text-sm">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-foreground text-sm">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={cn(
              "transition-all duration-700 delay-150",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8",
            )}
          >
            <div className="accent-card rounded-xl p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-background/50 border-white/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-background/50 border-white/10"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="organization"
                    className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
                  >
                    Organization
                  </label>
                  <Input
                    id="organization"
                    placeholder="Your company (optional)"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="bg-background/50 border-white/10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="bg-background/50 border-white/10 resize-none"
                  />
                </div>
                {isSuccess && (
                  <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-2 text-green-400 text-sm animate-in fade-in slide-in-from-bottom-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message sent successfully! We'll get back to you soon.</span>
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-btn text-white font-medium disabled:opacity-50"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
