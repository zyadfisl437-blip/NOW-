import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-blue-500 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {/* CTA Button */}
          <div className="flex justify-center md:justify-start">
            <Button 
              variant="outline" 
              className="bg-transparent border-white text-white hover:bg-white hover:text-blue-500 px-8 py-6 text-lg"
            >
              اعلن عن عقارك
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-4">
              <Link 
                href="tel:01128336883" 
                className="flex items-center gap-2 bg-white text-blue-500 rounded-full p-3 hover:bg-blue-100 transition-colors"
              >
                <Phone className="size-5" />
              </Link>
              <span className="text-xl font-semibold">01128336883</span>
              <Link 
                href="https://wa.me/201128336883" 
                target="_blank"
                className="flex items-center gap-2 bg-green-500 text-white rounded-full p-3 hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="size-5" />
              </Link>
            </div>
          </div>

          {/* Brand & Links */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">
              عقارات <span className="text-blue-200">Now</span>
            </h3>
            <p className="text-white/80 text-sm mb-4 leading-relaxed">
              يمكن شراء العقارات أو بيعها أو تأجيرها أو استئجارها، ويمكن أن تكون فرصة استثمارية قيمة. يمكن أن تكون قيمة العقارات...
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
              <Link href="/about" className="hover:underline">
                من نحن
              </Link>
              <Link href="/contact" className="hover:underline">
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-white/80 text-sm">
            جميع الحقوق محفوظة © موقع عقارات Now
          </p>
        </div>
      </div>
    </footer>
  )
}
