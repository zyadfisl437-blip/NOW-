import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Users, Award } from "lucide-react"

const team = [
  {
    name: "أحمد محمد",
    role: "المدير التنفيذي",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&facepad=2",
  },
  {
    name: "سارة أحمد",
    role: "مدير المبيعات",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&facepad=2",
  },
  {
    name: "محمد علي",
    role: "مدير التسويق",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&facepad=2",
  },
  {
    name: "نورا حسن",
    role: "خدمة العملاء",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&facepad=2",
  },
]

const stats = [
  { number: "5000+", label: "عقار متاح" },
  { number: "10000+", label: "عميل سعيد" },
  { number: "50+", label: "شركة شريكة" },
  { number: "15+", label: "سنة خبرة" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-900 pt-20 pb-16">
        <Navbar />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            من نحن
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            نحن منصة عقارية رائدة نربط بين البائعين والمشترين لتحقيق أفضل الصفقات العقارية
          </p>
        </div>
      </div>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
                  alt="About Us"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-blue-500 text-white p-6 rounded-xl">
                <p className="text-4xl font-bold">15+</p>
                <p className="text-sm">سنة من الخبرة</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                قصتنا
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                بدأت رحلتنا منذ أكثر من 15 عامًا بهدف واحد: جعل عملية البحث عن العقار المناسب أسهل وأكثر شفافية. نؤمن بأن كل شخص يستحق أن يجد منزل أحلامه أو استثماره المثالي.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                اليوم، نفخر بكوننا واحدة من أكبر المنصات العقارية في مصر، نخدم آلاف العملاء يوميًا ونتعاون مع أفضل شركات التطوير العقاري.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-500">{stat.number}</p>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <Eye className="size-8 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">رؤيتنا</h3>
                <p className="text-gray-600 leading-relaxed">
                  أن نكون المنصة العقارية الأولى في المنطقة العربية، نقدم تجربة مستخدم استثنائية تجمع بين التكنولوجيا المتقدمة والخبرة العقارية العميقة.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <Target className="size-8 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">مهمتنا</h3>
                <p className="text-gray-600 leading-relaxed">
                  تسهيل عملية البيع والشراء والتأجير العقاري من خلال توفير منصة موثوقة وشفافة تربط بين جميع أطراف السوق العقاري.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            قيمنا
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="size-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">الجودة</h3>
              <p className="text-gray-600">
                نلتزم بتقديم أعلى مستويات الجودة في جميع خدماتنا
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="size-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">الثقة</h3>
              <p className="text-gray-600">
                نبني علاقات طويلة الأمد مبنية على الثقة والشفافية
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="size-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">الابتكار</h3>
              <p className="text-gray-600">
                نسعى دائمًا لتطوير حلول مبتكرة تلبي احتياجات عملائنا
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
            فريقنا
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            فريق من الخبراء المتخصصين في مجال العقارات
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg overflow-hidden group">
                <div className="relative aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold text-gray-900">{member.name}</h4>
                  <p className="text-gray-600 text-sm">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
