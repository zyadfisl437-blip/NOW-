import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PropertyCard } from "@/components/property-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, SlidersHorizontal } from "lucide-react"

const properties = [
  {
    id: 1,
    title: "شقة فاخرة في القاهرة الجديدة",
    price: "2,500,000 جنيه",
    location: "القاهرة الجديدة",
    area: "180 م²",
    bedrooms: 3,
    type: "sale" as const,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "فيلا مستقلة في الشيخ زايد",
    price: "8,000,000 جنيه",
    location: "الشيخ زايد",
    area: "450 م²",
    bedrooms: 5,
    type: "sale" as const,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "شقة للإيجار في مدينة نصر",
    price: "15,000 جنيه/شهر",
    location: "مدينة نصر",
    area: "150 م²",
    bedrooms: 2,
    type: "rent" as const,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "دوبلكس في العاصمة الإدارية",
    price: "4,200,000 جنيه",
    location: "العاصمة الإدارية",
    area: "280 م²",
    bedrooms: 4,
    type: "sale" as const,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "شاليه على البحر بالساحل",
    price: "3,500,000 جنيه",
    location: "الساحل الشمالي",
    area: "120 م²",
    bedrooms: 2,
    type: "sale" as const,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "مكتب إداري للإيجار",
    price: "25,000 جنيه/شهر",
    location: "المعادي",
    area: "200 م²",
    bedrooms: 0,
    type: "rent" as const,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
  },
]

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header with background */}
      <div className="bg-gray-900 pt-20 pb-12">
        <Navbar />
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            جميع العقارات
          </h1>
          <p className="text-gray-300 text-center">
            تصفح أفضل العقارات المتاحة للبيع والإيجار
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Input 
                placeholder="ابحث عن عقار..."
                className="pr-10 h-12"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
            </div>
            <Button variant="outline" className="h-12 gap-2">
              <SlidersHorizontal className="size-4" />
              فلاتر البحث
            </Button>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            <Button variant="secondary" size="sm">
              الكل
            </Button>
            <Button variant="outline" size="sm">
              للبيع
            </Button>
            <Button variant="outline" size="sm">
              للإيجار
            </Button>
            <Button variant="outline" size="sm">
              شقق
            </Button>
            <Button variant="outline" size="sm">
              فلل
            </Button>
            <Button variant="outline" size="sm">
              مكاتب
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-10">
          <Button variant="outline" size="lg">
            تحميل المزيد
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
