"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, User } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-white text-xl font-bold">
            عقارات <span className="text-blue-400">Now</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/properties" className="text-white hover:text-blue-400 transition-colors">
              الأنواع
            </Link>
            <Link href="/about" className="text-white hover:text-blue-400 transition-colors">
              من نحن
            </Link>
            <Link href="/contact" className="text-white hover:text-blue-400 transition-colors">
              تواصل معنا
            </Link>
            <button className="text-white hover:text-blue-400 transition-colors text-sm">
              EN
            </button>
            <Link href="/login">
              <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
                <User className="size-4" />
                تسجيل
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-sm rounded-lg p-4 mt-2">
            <div className="flex flex-col gap-4">
              <Link href="/properties" className="text-white hover:text-blue-400 transition-colors">
                الأنواع
              </Link>
              <Link href="/about" className="text-white hover:text-blue-400 transition-colors">
                من نحن
              </Link>
              <Link href="/contact" className="text-white hover:text-blue-400 transition-colors">
                تواصل معنا
              </Link>
              <button className="text-white hover:text-blue-400 transition-colors text-sm text-right">
                EN
              </button>
              <Link href="/login">
                <Button variant="outline" className="w-full bg-transparent border-white text-white hover:bg-white hover:text-black">
                  <User className="size-4" />
                  تسجيل
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
