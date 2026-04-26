"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Search, ChevronDown } from "lucide-react"

export function Hero() {
  const [listingType, setListingType] = useState<"sale" | "rent">("sale")

  return (
    <section className="relative min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
            أسهل وآمن و أنسب سعر
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto text-pretty">
            استكشف العقارات المختلفة و تواصل مع التجار و الشركات الموثوقة
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-4xl mx-auto bg-black/80 backdrop-blur-sm rounded-xl p-4 md:p-6">
          {/* Listing Type Toggle */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="radio"
                  name="listingType"
                  checked={listingType === "sale"}
                  onChange={() => setListingType("sale")}
                  className="w-4 h-4 accent-blue-500"
                />
                للبيع
              </label>
              <label className="flex items-center gap-2 text-white cursor-pointer">
                <input
                  type="radio"
                  name="listingType"
                  checked={listingType === "rent"}
                  onChange={() => setListingType("rent")}
                  className="w-4 h-4 accent-blue-500"
                />
                للإيجار
              </label>
            </div>
            <span className="text-white text-sm">ابحث عن ما تريد</span>
          </div>

          {/* Search Input */}
          <div className="relative mb-4">
            <Input 
              placeholder="ابحث بالموقع أو المنطقة..."
              className="w-full bg-white h-12 pr-12 text-right"
            />
            <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button className="flex items-center justify-between bg-gray-700 text-white rounded-lg px-4 py-3 hover:bg-gray-600 transition-colors">
              <ChevronDown className="size-4" />
              <span>نوع العقار</span>
            </button>
            <button className="flex items-center justify-between bg-gray-700 text-white rounded-lg px-4 py-3 hover:bg-gray-600 transition-colors">
              <ChevronDown className="size-4" />
              <span>السعر</span>
            </button>
            <button className="flex items-center justify-between bg-gray-700 text-white rounded-lg px-4 py-3 hover:bg-gray-600 transition-colors">
              <ChevronDown className="size-4" />
              <span>المساحة</span>
            </button>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white h-auto py-3">
              <Search className="size-4 ml-2" />
              بحث
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
