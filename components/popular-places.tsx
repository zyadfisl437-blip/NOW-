"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"

const places = [
  {
    id: 1,
    name: "القاهرة الجديدة",
    image: "https://images.unsplash.com/photo-1549517045-bc93de075e53?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "العاصمة الإدارية",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "العالمين الجديدة",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "الساحل الشمالي",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "الشيخ زايد",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
  },
]

export function PopularPlaces() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            الأماكن الأكثر شهرة
          </h2>
          <p className="text-gray-600">
            اختر مكان سكنك أو مشروعك الجديد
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
            {places.map((place) => (
              <CarouselItem key={place.id} className="pr-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="relative group cursor-pointer overflow-hidden rounded-lg">
                  <div className="aspect-[4/5] relative">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg text-center">
                      {place.name}
                    </h3>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {places.map((_, index) => (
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
