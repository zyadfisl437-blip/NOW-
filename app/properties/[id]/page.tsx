import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  MapPin, 
  Maximize, 
  BedDouble, 
  Bath,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  ChevronRight
} from "lucide-react"

// Mock property data
const property = {
  id: 1,
  title: "شقة فاخرة في القاهرة الجديدة",
  price: "2,500,000 جنيه",
  location: "التجمع الخامس، القاهرة الجديدة",
  area: "180 م²",
  bedrooms: 3,
  bathrooms: 2,
  type: "sale" as const,
  description: `شقة فاخرة في موقع متميز بالتجمع الخامس، تتميز بتشطيبات عالية الجودة وإطلالة رائعة. الشقة مكونة من 3 غرف نوم واسعة، 2 حمام، صالة كبيرة، ومطبخ مجهز بالكامل.

المميزات:
- موقع متميز قريب من جميع الخدمات
- تشطيب سوبر لوكس
- جراج خاص
- حديقة مشتركة
- أمن 24 ساعة
- مصاعد حديثة`,
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
  ],
  agent: {
    name: "أحمد محمد",
    phone: "01128336883",
    company: "عقارات Now",
  },
}

export default function PropertyDetailsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gray-900 pt-20 pb-8">
        <Navbar />
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Link href="/" className="hover:text-white">
              الرئيسية
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/properties" className="hover:text-white">
              العقارات
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-white">{property.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-6">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
                <Badge 
                  className={`absolute top-4 right-4 ${
                    property.type === "sale" 
                      ? "bg-blue-500" 
                      : "bg-green-500"
                  }`}
                >
                  {property.type === "sale" ? "للبيع" : "للإيجار"}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {property.images.slice(1).map((image, index) => (
                  <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={image}
                      alt={`صورة ${index + 2}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Property Info */}
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{property.title}</CardTitle>
                    <p className="text-gray-600 flex items-center gap-1">
                      <MapPin className="size-4" />
                      {property.location}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon">
                      <Heart className="size-5" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="size-5" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-blue-500 text-3xl font-bold mb-6">
                  {property.price}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <Maximize className="size-6 mx-auto mb-2 text-blue-500" />
                    <p className="text-gray-600 text-sm">المساحة</p>
                    <p className="font-semibold">{property.area}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <BedDouble className="size-6 mx-auto mb-2 text-blue-500" />
                    <p className="text-gray-600 text-sm">غرف النوم</p>
                    <p className="font-semibold">{property.bedrooms}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <Bath className="size-6 mx-auto mb-2 text-blue-500" />
                    <p className="text-gray-600 text-sm">الحمامات</p>
                    <p className="font-semibold">{property.bathrooms}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <MapPin className="size-6 mx-auto mb-2 text-blue-500" />
                    <p className="text-gray-600 text-sm">الموقع</p>
                    <p className="font-semibold">ممتاز</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">الوصف</h3>
                  <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Agent Contact */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>تواصل مع المعلن</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-500 text-2xl font-bold">
                      {property.agent.name.charAt(0)}
                    </span>
                  </div>
                  <h4 className="font-semibold text-lg">{property.agent.name}</h4>
                  <p className="text-gray-600 text-sm">{property.agent.company}</p>
                </div>

                <div className="space-y-3">
                  <Link href={`tel:${property.agent.phone}`}>
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 gap-2">
                      <Phone className="size-4" />
                      اتصل الآن
                    </Button>
                  </Link>
                  <Link href={`https://wa.me/2${property.agent.phone}`} target="_blank">
                    <Button variant="outline" className="w-full gap-2 mt-3 border-green-500 text-green-600 hover:bg-green-50">
                      <MessageCircle className="size-4" />
                      واتساب
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
