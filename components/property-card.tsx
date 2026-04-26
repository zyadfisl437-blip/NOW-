import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Maximize, BedDouble } from "lucide-react"

interface PropertyCardProps {
  id: number
  title: string
  price: string
  location: string
  area: string
  bedrooms: number
  type: "sale" | "rent"
  image: string
}

export function PropertyCard({
  id,
  title,
  price,
  location,
  area,
  bedrooms,
  type,
  image,
}: PropertyCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge 
          className={`absolute top-3 right-3 ${
            type === "sale" 
              ? "bg-blue-500 hover:bg-blue-600" 
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {type === "sale" ? "للبيع" : "للإيجار"}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
          {title}
        </h3>
        <p className="text-blue-500 font-bold text-xl mb-3">
          {price}
        </p>
        <div className="flex flex-wrap gap-3 text-gray-600 text-sm mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="size-4" />
            {location}
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="size-4" />
            {area}
          </span>
          <span className="flex items-center gap-1">
            <BedDouble className="size-4" />
            {bedrooms} غرف
          </span>
        </div>
        <Link href={`/properties/${id}`}>
          <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
            عرض التفاصيل
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
