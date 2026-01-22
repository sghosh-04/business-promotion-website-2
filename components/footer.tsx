"use client"

import Link from "next/link"
import Image from "next/image"
import { Linkedin, Twitter, Instagram, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const services = [
  "3D Printing",
  "3D Designing",
  "Graphic Design",
  "Software Development",
  "Web Development",
  "Social Media Management",
  "Video Editing",
]

const products = ["Attendance System", "Human Detection Software", "Billing Software"]

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  { icon: Mail, href: "mailto:aestix05@gmail.com", label: "Email" },
  { icon: Instagram, href: "https://instagram.com/aestix.vision", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

export function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for subscribing to our newsletter!")
  }

  return (
    <footer className="bg-card border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-105">
                <Image src="/images/logo.png" alt="Aestix Visions & Technology" fill className="object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-card-foreground">AESTIX VISIONS</span>
                <span className="text-[10px] text-purple-400 tracking-[0.15em] font-medium">& TECHNOLOGY</span>
              </div>
            </Link>
            <p className="mt-4 text-muted-foreground text-sm leading-relaxed max-w-xs">
              Your complete creative technology partner. Transforming ideas into reality with innovation and expertise.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground hover:text-purple-400 hover:bg-white/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-sm text-muted-foreground hover:text-purple-400 transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4 text-sm">Products</h4>
            <ul className="space-y-2.5">
              {products.map((product) => (
                <li key={product}>
                  <Link
                    href="#products"
                    className="text-sm text-muted-foreground hover:text-purple-400 transition-colors duration-300"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold text-card-foreground mb-4 mt-6 text-sm">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.slice(0, 3).map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-purple-400 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4 text-sm">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Stay updated with our latest projects and insights.</p>
            <form className="flex flex-col gap-2" onSubmit={handleSubscribe}>
              <Input
                type="email"
                placeholder="Enter email"
                className="bg-white/5 border-white/10 flex-1 focus:border-purple-500/50 transition-colors text-sm"
              />
              <Button
                type="submit"
                className="gradient-bg text-white hover:opacity-90 transition-all duration-300 text-sm"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} <span className="text-purple-400">Aestix Visions & Technology</span>. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-purple-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-purple-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
