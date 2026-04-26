"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login:", loginData)
    alert("تم تسجيل الدخول بنجاح!")
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (registerData.password !== registerData.confirmPassword) {
      alert("كلمات المرور غير متطابقة!")
      return
    }
    console.log("Register:", registerData)
    alert("تم إنشاء الحساب بنجاح!")
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-gray-900">
            عقارات <span className="text-blue-500">Now</span>
          </Link>
          <p className="text-gray-600 mt-2">مرحبًا بك في منصتنا العقارية</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="pb-0">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">تسجيل الدخول</TabsTrigger>
                <TabsTrigger value="register">حساب جديد</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login">
                <CardTitle className="text-xl mt-4 mb-2">تسجيل الدخول</CardTitle>
                <CardContent className="px-0 pt-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني
                      </label>
                      <div className="relative">
                        <Input
                          type="email"
                          required
                          placeholder="أدخل بريدك الإلكتروني"
                          className="pr-10"
                          value={loginData.email}
                          onChange={(e) =>
                            setLoginData({ ...loginData, email: e.target.value })
                          }
                        />
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        كلمة المرور
                      </label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="أدخل كلمة المرور"
                          className="pr-10 pl-10"
                          value={loginData.password}
                          onChange={(e) =>
                            setLoginData({ ...loginData, password: e.target.value })
                          }
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? (
                            <EyeOff className="size-5" />
                          ) : (
                            <Eye className="size-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 accent-blue-500" />
                        تذكرني
                      </label>
                      <Link href="#" className="text-blue-500 hover:underline">
                        نسيت كلمة المرور؟
                      </Link>
                    </div>

                    <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 h-12">
                      تسجيل الدخول
                    </Button>
                  </form>
                </CardContent>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register">
                <CardTitle className="text-xl mt-4 mb-2">إنشاء حساب جديد</CardTitle>
                <CardContent className="px-0 pt-4">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الاسم الكامل
                      </label>
                      <div className="relative">
                        <Input
                          required
                          placeholder="أدخل اسمك الكامل"
                          className="pr-10"
                          value={registerData.name}
                          onChange={(e) =>
                            setRegisterData({ ...registerData, name: e.target.value })
                          }
                        />
                        <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني
                      </label>
                      <div className="relative">
                        <Input
                          type="email"
                          required
                          placeholder="أدخل بريدك الإلكتروني"
                          className="pr-10"
                          value={registerData.email}
                          onChange={(e) =>
                            setRegisterData({ ...registerData, email: e.target.value })
                          }
                        />
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الهاتف
                      </label>
                      <div className="relative">
                        <Input
                          type="tel"
                          required
                          placeholder="أدخل رقم هاتفك"
                          className="pr-10"
                          value={registerData.phone}
                          onChange={(e) =>
                            setRegisterData({ ...registerData, phone: e.target.value })
                          }
                        />
                        <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        كلمة المرور
                      </label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="أدخل كلمة المرور"
                          className="pr-10 pl-10"
                          value={registerData.password}
                          onChange={(e) =>
                            setRegisterData({ ...registerData, password: e.target.value })
                          }
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? (
                            <EyeOff className="size-5" />
                          ) : (
                            <Eye className="size-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        تأكيد كلمة المرور
                      </label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="أعد إدخال كلمة المرور"
                          className="pr-10"
                          value={registerData.confirmPassword}
                          onChange={(e) =>
                            setRegisterData({
                              ...registerData,
                              confirmPassword: e.target.value,
                            })
                          }
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 h-12">
                      إنشاء الحساب
                    </Button>
                  </form>
                </CardContent>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-gray-600 hover:text-blue-500">
            العودة إلى الصفحة الرئيسية
          </Link>
        </div>
      </div>
    </main>
  )
}
