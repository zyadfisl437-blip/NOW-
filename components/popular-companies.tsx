"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"

const companies = [
  {
    id: 1,
    name: "المقاولون العرب",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "المعمار المرشدي",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "بالم هيلز",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "إعمار مصر",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "طلعت مصطفى",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
  },
]

export function PopularCompanies() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            الشركات الأكثر شهرة
          </h2>
          <p className="text-gray-600">
            اختر من بين شركات العقارات الموثوقة و المشهورة
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            direction: "rtl",
          }}
          className="w-full"
          setApi={(api) => {
            api?.on("select", () => {
              setActiveIndex(api.selectedScrollSnap())
            })
          }}
        >
          <CarouselContent className="-mr-4">
            {companies.map((company) => (
              <CarouselItem key={company.id} className="pr-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="relative group cursor-pointer overflow-hidden rounded-lg bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-square relative">
                    <Image
                      src={company.image}
                      alt={company.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <h3 className="text-gray-900 font-semibold text-center">
                      {company.name}
                    </h3>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {companies.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === activeIndex ? "bg-gray-900" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
