"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Search,
  Star,
  Clock,
  Phone,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Calendar,
  Filter,
  User,
  Home,
  Check,
} from "lucide-react"

export default function HomePage() {
  const [userType, setUserType] = useState<"client" | "provider" | null>(null)
  const [clientFlow, setClientFlow] = useState<
    "onboarding" | "login" | "register" | "home" | "profile" | "service-detail" | "booking" | "payment" | "transactions"
  >("onboarding")
  const [providerFlow, setProviderFlow] = useState<
    | "onboarding"
    | "login"
    | "register"
    | "dashboard"
    | "profile"
    | "agenda"
    | "services"
    | "create-service"
    | "edit-service"
    | "subscription"
  >("onboarding")
  const [selectedService, setSelectedService] = useState<any>(null)
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")

  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [showPaymentMethods, setShowPaymentMethods] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")
  const [showCardForm, setShowCardForm] = useState(false)
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false)
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  const [clientActiveTab, setClientActiveTab] = useState("inicio")

  if (userType === "client") {
    return (
      <ClientFlow
        flow={clientFlow}
        setFlow={setClientFlow}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
        clientActiveTab={clientActiveTab}
        setClientActiveTab={setClientActiveTab}
      />
    )
  }

  if (userType === "provider") {
    return <ProviderFlow flow={providerFlow} setFlow={setProviderFlow} />
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-4">
          {/* Placeholder image */}
          <div className="w-16 h-16 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">PuntoEncuentro</h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Un espacio para encontrar, ofrecer
              <br />y ayudarnos entre todos.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex gap-3">
            <div className="flex-1 space-y-2">
              <Button
                onClick={() => setUserType("client")}
                className="w-full h-14 text-sm bg-primary hover:bg-primary/90"
                variant="default"
              >
                Contratar servicios
              </Button>
              <p className="text-xs text-gray-500 text-center leading-tight">
                Busca servicios, revisa tu
                <br />
                historial y gestiona tus citas.
              </p>
            </div>

            <div className="flex-1 space-y-2">
              <Button
                onClick={() => setUserType("provider")}
                variant="outline"
                className="w-full h-14 text-sm border-gray-300 hover:bg-gray-50"
              >
                Ofrecer un servicio
              </Button>
              <p className="text-xs text-gray-500 text-center leading-tight">
                Ofrece tu trabajo y<br />
                conecta con nuevos clientes.
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <button className="text-sm text-gray-600 underline">Iniciar sesión</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProviderFlow({ flow, setFlow }: { flow: string; setFlow: (flow: any) => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">Punto Encuentro</h1>
          <p className="text-muted-foreground">Panel de Proveedor</p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <p className="text-center text-muted-foreground">Funcionalidad de proveedor en desarrollo</p>
            <Button onClick={() => window.location.reload()} className="w-full">
              Volver al inicio
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ClientFlow({
  flow,
  setFlow,
  selectedService,
  setSelectedService,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  clientActiveTab,
  setClientActiveTab,
}: {
  flow: string
  setFlow: (flow: string) => void
  selectedService: any
  setSelectedService: (service: any) => void
  selectedDate: string
  setSelectedDate: (date: string) => void
  selectedTime: string
  setSelectedTime: (time: string) => void
  clientActiveTab: string
  setClientActiveTab: (tab: string) => void
}) {
  if (flow === "login") {
    return <ClientLogin setFlow={setFlow} />
  }

  if (flow === "register") {
    return <ClientRegister setFlow={setFlow} />
  }

  if (flow === "home") {
    return (
      <ClientHome
        setFlow={setFlow}
        setSelectedService={setSelectedService}
        clientActiveTab={clientActiveTab}
        setClientActiveTab={setClientActiveTab}
      />
    )
  }

  if (flow === "profile") {
    return <ClientProfile setFlow={setFlow} />
  }

  if (flow === "transactions") {
    return <TransactionsScreen setFlow={setFlow} />
  }

  if (flow === "service-detail") {
    return <ServiceDetail service={selectedService} setFlow={setFlow} setClientActiveTab={setClientActiveTab} />
  }

  if (flow === "booking") {
    return (
      <BookingCalendar
        service={selectedService}
        setFlow={setFlow}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
      />
    )
  }

  if (flow === "payment") {
    return (
      <PaymentScreen
        service={selectedService}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        setFlow={setFlow}
      />
    )
  }

  return <ClientOnboarding setFlow={setFlow} />
}

function ClientOnboarding({ setFlow }: { setFlow: (flow: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">Punto Encuentro</h1>
          <p className="text-muted-foreground">Encuentra el servicio perfecto</p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <Button onClick={() => setFlow("register")} className="w-full h-12 text-base">
              Registrarse
            </Button>

            <Button onClick={() => setFlow("login")} variant="outline" className="w-full h-12 text-base">
              Iniciar sesión
            </Button>
          </CardContent>
        </Card>

        <Button variant="ghost" onClick={() => window.location.reload()} className="w-full">
          ← Volver
        </Button>
      </div>
    </div>
  )
}

function ClientLogin({ setFlow }: { setFlow: (flow: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">Punto Encuentro</h1>
          <p className="text-muted-foreground">Inicia sesión en tu cuenta</p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="tu@email.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <Button onClick={() => setFlow("home")} className="w-full h-12 text-base">
              Iniciar sesión
            </Button>

            <div className="text-center">
              <Button variant="link" onClick={() => setFlow("register")} className="text-sm text-muted-foreground">
                ¿No tienes cuenta? Regístrate
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button variant="ghost" onClick={() => setFlow("onboarding")} className="w-full">
          ← Volver
        </Button>
      </div>
    </div>
  )
}

function ClientRegister({ setFlow }: { setFlow: (flow: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">Punto Encuentro</h1>
          <p className="text-muted-foreground">Crea tu cuenta</p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input id="name" placeholder="Juan Pérez" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="tu@email.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>

            <Button onClick={() => setFlow("home")} className="w-full h-12 text-base">
              Registrarse
            </Button>

            <div className="text-center">
              <Button variant="link" onClick={() => setFlow("login")} className="text-sm text-muted-foreground">
                ¿Ya tienes cuenta? Inicia sesión
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button variant="ghost" onClick={() => setFlow("onboarding")} className="w-full">
          ← Volver
        </Button>
      </div>
    </div>
  )
}

function ClientHome({
  setFlow,
  setSelectedService,
  clientActiveTab,
  setClientActiveTab,
}: {
  setFlow: (flow: string) => void
  setSelectedService: (service: any) => void
  clientActiveTab: string
  setClientActiveTab: (tab: string) => void
}) {
  const [activeTab, setActiveTab] = useState(clientActiveTab)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"home" | "recommendations" | "nearby" | "category" | "allCategories">("home")
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>("")

  const services = [
    {
      id: 1,
      name: "Peluquería Elegance",
      profession: "Peluquero/a",
      price: "$5000",
      rating: 4.8,
      category: "Belleza",
      description:
        "Cortes modernos y tratamientos capilares de alta calidad. Especialistas en coloración y peinados para eventos especiales.",
      contact: {
        email: "elegance@ejemplo.com",
        phone: "11 1234-5678",
      },
      image: "/elegant-hair-salon.png",
      provider: "María González",
      reviews: 600,
      badge: "Prometo",
    },
    {
      id: 2,
      name: "Clases de Yoga con Ana",
      profession: "Instructor de Yoga",
      price: "$4000",
      rating: 4.6,
      category: "Deporte",
      description:
        "Clases personalizadas de yoga para todos los niveles. Enfoque en relajación, flexibilidad y bienestar mental.",
      contact: {
        email: "ana.yoga@ejemplo.com",
        phone: "11 2345-6789",
      },
      image: "/peaceful-yoga-studio.png",
      provider: "Ana Martínez",
      reviews: 600,
      badge: "Prometo",
    },
    {
      id: 3,
      name: "Masajes Relax Center",
      profession: "Masajista",
      price: "$6000",
      rating: 4.9,
      category: "Salud",
      description:
        "Centro especializado en masajes terapéuticos y relajantes. Ambiente tranquilo y profesionales certificados.",
      contact: {
        email: "info@relaxcenter.com",
        phone: "11 3456-7890",
      },
      image: "/relaxing-massage-room.png",
      provider: "Carlos Ruiz",
      reviews: 600,
      badge: "Prometo",
    },
    {
      id: 4,
      name: "Servicio de Plomería",
      profession: "Plomero",
      price: "$6000",
      rating: 4.8,
      category: "Oficios",
      description: "Servicio de plomería profesional para el hogar",
      contact: {
        email: "plomero@ejemplo.com",
        phone: "11 4567-8901",
      },
      image: "/plumber-tools.png",
      provider: "Fulanito Pérez",
      reviews: 600,
      badge: "Prometo",
      distance: "A 2 km de ti",
    },
  ]

  const categories = [
    { name: "Oficios", icon: "🔧" },
    { name: "Profesionales", icon: "💼" },
    { name: "Aprendizaje", icon: "📚" },
    { name: "Belleza", icon: "💄" },
    { name: "Salud", icon: "🏥" },
    { name: "Deporte", icon: "⚽" },
    { name: "Hogar", icon: "🏠" },
    { name: "Tecnología", icon: "💻" },
    { name: "Educación", icon: "🎓" },
    { name: "Mascotas", icon: "🐕" },
    { name: "Eventos", icon: "🎉" },
    { name: "Transporte", icon: "🚗" },
  ]

  const [searchTerm, setSearchTerm] = useState("")

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || service.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const generateCalendar = () => {
    const today = new Date()
    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()
    const firstDay = new Date(currentYear, currentMonth, 1)
    const lastDay = new Date(currentYear, currentMonth + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())

    const days = []
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      days.push(date)
    }
    return days
  }

  const handleServiceClick = (service: any) => {
    setSelectedService(service)
    setFlow("service-detail")
  }

  const handleVerMas = () => {
    setViewMode("recommendations")
  }

  const handleCercaTuyo = () => {
    setViewMode("nearby")
  }

  const handleMasCategories = () => {
    setViewMode("allCategories")
  }

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategoryName(categoryName)
    setViewMode("category")
  }

  const handleBackToHome = () => {
    setViewMode("home")
    setSelectedCategory(null)
  }

  if (activeTab === "agenda") {
    const calendarDays = generateCalendar()
    const today = new Date()
    const monthNames = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ]

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-b">
          <Button variant="ghost" size="sm" onClick={() => setActiveTab("home")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Agenda</h1>
          <div className="w-8" />
        </div>

        {/* Calendar */}
        <div className="bg-white mx-4 mt-4 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Mayo 2025</h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"].map((day) => (
              <div key={day} className="text-center text-sm text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const dayNumber = day.getDate()
              const isCurrentMonth = day.getMonth() === today.getMonth()
              const isToday = day.toDateString() === today.toDateString()
              const isAppointmentDay = dayNumber === 15 || dayNumber === 22

              return (
                <div
                  key={index}
                  className={`
                    aspect-square flex items-center justify-center text-sm rounded-lg cursor-pointer
                    ${!isCurrentMonth ? "text-gray-300" : "text-gray-700"}
                    ${isToday ? "bg-blue-100 text-blue-600 font-semibold" : ""}
                    ${isAppointmentDay && isCurrentMonth ? "bg-purple-600 text-white" : ""}
                    ${!isAppointmentDay && isCurrentMonth ? "hover:bg-gray-100" : ""}
                  `}
                >
                  {dayNumber}
                </div>
              )
            })}
          </div>
        </div>

        {/* Próximas citas */}
        <div className="mx-4 mt-6">
          <h3 className="text-lg font-semibold mb-3">Próximas citas</h3>
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center gap-3">
              <img src="/juan-gomez-profile.jpg" alt="Juan Gomez" className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1">
                <h4 className="font-medium">Pintor</h4>
                <p className="text-sm text-gray-600">Juan Gomez</p>
                <p className="text-sm text-gray-500">15 Mayo, 10:00 AM</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">$20.000</p>
                <p className="text-xs text-green-600">Confirmado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions link */}
        <div className="mx-4 mt-4">
          <Button
            variant="outline"
            className="w-full justify-between bg-white"
            onClick={() => setActiveTab("transactions")}
          >
            <span>Ver transacciones</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Bottom tab bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-2">
          <div className="flex justify-around">
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("home")}
            >
              <Home className={`h-5 w-5 ${activeTab === "home" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "home" ? "text-purple-600" : "text-gray-400"}`}>Inicio</span>
            </Button>
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("agenda")}
            >
              <Calendar className={`h-5 w-5 ${activeTab === "agenda" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "agenda" ? "text-purple-600" : "text-gray-400"}`}>Agenda</span>
            </Button>
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("profile")}
            >
              <User className={`h-5 w-5 ${activeTab === "profile" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "profile" ? "text-purple-600" : "text-gray-400"}`}>Perfil</span>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (activeTab === "transactions") {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-b">
          <Button variant="ghost" size="sm" onClick={() => setActiveTab("agenda")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Transacciones</h1>
          <div className="w-8" />
        </div>

        {/* Transactions list */}
        <div className="p-4 space-y-3">
          {[1, 2, 3, 4, 5, 6].map((_, index) => (
            <div key={index} className="bg-white rounded-xl p-4 flex items-center gap-3">
              <img src="/juan-gomez-profile.jpg" alt="Fulanito" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <p className="font-medium">Pagaste a Fulanito</p>
                <p className="text-sm text-gray-500">15 Mayo 2025</p>
              </div>
              <p className="font-semibold">$20.000</p>
            </div>
          ))}
        </div>

        {/* Bottom tab bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-2">
          <div className="flex justify-around">
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("home")}
            >
              <Home className={`h-5 w-5 ${activeTab === "home" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "home" ? "text-purple-600" : "text-gray-400"}`}>Inicio</span>
            </Button>
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("agenda")}
            >
              <Calendar className={`h-5 w-5 ${activeTab === "agenda" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "agenda" ? "text-purple-600" : "text-gray-400"}`}>Agenda</span>
            </Button>
            <Button
              variant="ghost"
              className="flex flex-col items-center gap-1 h-auto py-2"
              onClick={() => setActiveTab("profile")}
            >
              <User className={`h-5 w-5 ${activeTab === "profile" ? "text-purple-600" : "text-gray-400"}`} />
              <span className={`text-xs ${activeTab === "profile" ? "text-purple-600" : "text-gray-400"}`}>Perfil</span>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (activeTab === "perfil") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm p-4">
          <h1 className="text-xl font-bold text-primary text-center">Perfil</h1>
        </div>
        <div className="p-4">
          <Button onClick={() => setFlow("profile")} className="w-full">
            Ver perfil completo
          </Button>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="flex justify-around py-2">
            <button onClick={() => setActiveTab("inicio")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">🏠</div>
              <span className="text-xs text-primary">Inicio</span>
            </button>
            <button onClick={() => setActiveTab("agenda")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">📅</div>
              <span className="text-xs text-gray-400">Agenda</span>
            </button>
            <button onClick={() => setActiveTab("perfil")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">👤</div>
              <span className="text-xs text-primary">Perfil</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (viewMode === "recommendations") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm p-4 flex items-center">
          <button onClick={handleBackToHome} className="mr-3">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold text-primary">Recomendados</h1>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 gap-4">
            {services.map((service) => (
              <Card
                key={service.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleServiceClick(service)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-gray-400">📷</div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-base">{service.profession}</h3>
                        <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">{service.badge}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{service.provider}</p>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>
                          {service.rating} ({service.reviews} vecinos)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="flex justify-around py-2">
            <button onClick={() => setActiveTab("inicio")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">🏠</div>
              <span className="text-xs text-primary">Inicio</span>
            </button>
            <button onClick={() => setActiveTab("agenda")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">📅</div>
              <span className="text-xs text-gray-400">Agenda</span>
            </button>
            <button onClick={() => setActiveTab("perfil")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">👤</div>
              <span className="text-xs text-gray-400">Perfil</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (viewMode === "nearby") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm p-4 flex items-center">
          <button onClick={handleBackToHome} className="mr-3">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold text-primary">Cerca tuyo</h1>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 gap-4">
            {services
              .filter((service) => service.distance)
              .map((service) => (
                <Card
                  key={service.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleServiceClick(service)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="text-gray-400">📷</div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-base">{service.profession}</h3>
                          <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">{service.badge}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{service.provider}</p>
                        <p className="text-xs text-primary mb-2">{service.distance}</p>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>
                            {service.rating} ({service.reviews} vecinos)
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="flex justify-around py-2">
            <button onClick={() => setActiveTab("inicio")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">🏠</div>
              <span className="text-xs text-primary">Inicio</span>
            </button>
            <button onClick={() => setActiveTab("agenda")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">📅</div>
              <span className="text-xs text-gray-400">Agenda</span>
            </button>
            <button onClick={() => setActiveTab("perfil")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">👤</div>
              <span className="text-xs text-gray-400">Perfil</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (viewMode === "allCategories") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm p-4 flex items-center">
          <button onClick={handleBackToHome} className="mr-3">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold text-primary">Todas las categorías</h1>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-3 gap-4">
            {categories.map((category) => (
              <div
                key={category.name}
                className="flex flex-col items-center cursor-pointer p-4 bg-white rounded-2xl shadow-sm"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mb-2">
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <span className="text-sm font-medium text-center">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="flex justify-around py-2">
            <button onClick={() => setActiveTab("inicio")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">🏠</div>
              <span className="text-xs text-primary">Inicio</span>
            </button>
            <button onClick={() => setActiveTab("agenda")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">📅</div>
              <span className="text-xs text-gray-400">Agenda</span>
            </button>
            <button onClick={() => setActiveTab("perfil")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">👤</div>
              <span className="text-xs text-gray-400">Perfil</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (viewMode === "category") {
    const categoryServices = services.filter(
      (service) => service.category?.toLowerCase() === selectedCategoryName.toLowerCase(),
    )

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm p-4 flex items-center">
          <button onClick={handleBackToHome} className="mr-3">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold text-primary">{selectedCategoryName}</h1>
        </div>
        <div className="p-4">
          {categoryServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {categoryServices.map((service) => (
                <Card
                  key={service.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleServiceClick(service)}
                >
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="text-gray-400">📷</div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{service.provider}</span>
                          <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">{service.badge}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{service.name}</p>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>
                            {service.rating} ({service.reviews} vecinos)
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <p>No hay servicios disponibles en esta categoría</p>
            </div>
          )}
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="flex justify-around py-2">
            <button onClick={() => setActiveTab("inicio")} className="flex flex-col items-center py-2 px-4">
              <div className="text-primary mb-1">🏠</div>
              <span className="text-xs text-primary">Inicio</span>
            </button>
            <button onClick={() => setActiveTab("agenda")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">📅</div>
              <span className="text-xs text-gray-400">Agenda</span>
            </button>
            <button onClick={() => setActiveTab("perfil")} className="flex flex-col items-center py-2 px-4">
              <div className="text-gray-400 mb-1">👤</div>
              <span className="text-xs text-gray-400">Perfil</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm p-4">
        <h1 className="text-xl font-bold text-primary text-center mb-4">Punto Encuentro</h1>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Buscar servicio"
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-3">Categorías</h2>
          <div className="flex gap-4 items-center">
            {categories.slice(0, 3).map((category) => (
              <div
                key={category.name}
                className="flex flex-col items-center cursor-pointer flex-shrink-0"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mb-2">
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <span className="text-sm font-medium whitespace-nowrap">{category.name}</span>
              </div>
            ))}
            <div className="flex flex-col items-center cursor-pointer flex-shrink-0" onClick={handleMasCategories}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
                <span className="text-2xl text-primary">⋯</span>
              </div>
              <span className="text-sm font-medium text-primary">Más</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Recomendados</h2>
            <button onClick={handleVerMas} className="text-sm text-primary">
              Ver más
            </button>
          </div>
          <div className="space-y-3">
            {services.slice(0, 2).map((service) => (
              <Card
                key={service.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleServiceClick(service)}
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-1461683093-612x612.jpg-k4S0EWZ8knq03aEj0oOOdjrXraNlJK.jpeg"
                        alt="Servicio"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">{service.badge}</span>
                        <button className="ml-auto">⋯</button>
                      </div>
                      <h3 className="font-semibold text-base mb-1">{service.profession}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                        <User className="h-4 w-4" />
                        <span>{service.provider}</span>
                      </div>
                      <div className="text-lg font-bold text-primary">{service.price}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <button onClick={handleCercaTuyo} className="text-lg font-semibold mb-3 text-left">
            Cerca tuyo
          </button>
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleServiceClick(services[3])}
          >
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-1461683093-612x612.jpg-k4S0EWZ8knq03aEj0oOOdjrXraNlJK.jpeg"
                    alt="Servicio"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">Oficio</span>
                    <button className="ml-auto">⋯</button>
                  </div>
                  <h3 className="font-semibold text-base mb-1">{services[3].profession}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                    <User className="h-4 w-4" />
                    <span>{services[3].provider}</span>
                  </div>
                  <div className="text-lg font-bold text-primary">{services[3].price}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex justify-around py-2">
          <button
            onClick={() => {
              setActiveTab("inicio")
              setClientActiveTab("inicio")
            }}
            className="flex flex-col items-center py-2 px-4"
          >
            <div className="text-primary mb-1">🏠</div>
            <span className="text-xs text-primary">Inicio</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("agenda")
              setClientActiveTab("agenda")
            }}
            className="flex flex-col items-center py-2 px-4"
          >
            <div className="text-gray-400 mb-1">📅</div>
            <span className="text-xs text-gray-400">Agenda</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("perfil")
              setClientActiveTab("perfil")
            }}
            className="flex flex-col items-center py-2 px-4"
          >
            <div className="text-gray-400 mb-1">👤</div>
            <span className="text-xs text-gray-400">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function ServiceDetail({
  service,
  setFlow,
  setClientActiveTab,
}: { service: any; setFlow: (flow: string) => void; setClientActiveTab: (tab: string) => void }) {
  const [showBookingOverlay, setShowBookingOverlay] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showBookingConfirmation, setShowBookingConfirmation] = useState(false)
  const [selectedBookingDate, setSelectedBookingDate] = useState<number | null>(null)
  const [selectedBookingTime, setSelectedBookingTime] = useState<string | null>(null)
  const [currentBookingMonth, setCurrentBookingMonth] = useState(new Date(2025, 4, 1)) // May 2025

  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [showPaymentMethods, setShowPaymentMethods] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")
  const [showCardForm, setShowCardForm] = useState(false)
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false)
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  if (!service) return null

  return (
    <div className="min-h-screen bg-white relative">
      <div className="relative">
        {/* Hero Image */}
        <div className="relative h-64">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-1461683093-612x612.jpg-k4S0EWZ8knq03aEj0oOOdjrXraNlJK.jpeg"
            alt={service.name}
            className="w-full h-full object-cover"
          />
          {/* Header overlay */}
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent">
            <div className="flex items-center justify-between text-white">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFlow("home")}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <h1 className="text-lg font-semibold">{service.name}</h1>
              <div className="w-8" /> {/* Spacer for centering */}
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/premium_photo-1689568158814-3b8e9c1a9618.jfif-k3BlfEDNrB81POD8w9Xn2CRDx8iU5f.jpeg"
                alt="Juan Gomez"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Juan Gomez</h3>
              <p className="text-sm text-gray-500">Centro de Arica</p>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.4</span>
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-3">Contacto</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-700">+56 9 2222 00000</span>
            </div>
            <p className="text-sm text-gray-600">Funcionamiento garantizado</p>
          </div>
        </div>

        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-3">Sobre el servicio</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-2">
            Servicio integral de pintura profesional. Contamos con pincelería completa, set de rodillos de alta calidad
            y pinturas premium. Realizamos trabajos de interior y exterior con acabados impecables. Experiencia de más
            de 10 años en el rubro, garantizando resultados duraderos y de excelente calidad.
          </p>
          <button className="text-sm text-purple-600 font-medium">Leer más</button>
        </div>

        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700">Lunes a viernes - 9hs a 18hs</span>
          </div>
        </div>

        <div className="p-4 pb-20">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-sm text-gray-500">desde</span>
              <span className="text-2xl font-bold text-gray-900 ml-1">$20.000</span>
            </div>
          </div>

          <Button
            className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium"
            onClick={() => setShowBookingOverlay(true)}
          >
            Agendar
          </Button>
        </div>
      </div>

      {showBookingOverlay && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowBookingOverlay(false)} />

          {/* Overlay content */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Turno</h2>
              <p className="text-sm text-gray-600 mb-6">Selecciona el día</p>

              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const prevMonth = new Date(currentBookingMonth.getFullYear(), currentBookingMonth.getMonth() - 1)
                    setCurrentBookingMonth(prevMonth)
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h3 className="font-semibold text-lg">Mayo 2025</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const nextMonth = new Date(currentBookingMonth.getFullYear(), currentBookingMonth.getMonth() + 1)
                    setCurrentBookingMonth(nextMonth)
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Days of week header */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-1 mb-6">
                {Array.from({ length: 35 }, (_, i) => {
                  const dayNumber = i - 2 // Adjust for May 2025 starting on Thursday
                  const isValidDay = dayNumber > 0 && dayNumber <= 31
                  const isSelected = selectedBookingDate === dayNumber

                  return (
                    <div key={i} className="aspect-square">
                      {isValidDay && (
                        <Button
                          variant={isSelected ? "default" : "ghost"}
                          size="sm"
                          className={`w-full h-full ${isSelected ? "bg-gray-800 text-white" : "hover:bg-gray-100"}`}
                          onClick={() => setSelectedBookingDate(dayNumber)}
                        >
                          {dayNumber}
                        </Button>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Time slots */}
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3">Servicios el día</p>
                <div className="grid grid-cols-4 gap-2">
                  {["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"].map((time) => (
                    <Button
                      key={time}
                      variant={selectedBookingTime === time ? "default" : "outline"}
                      size="sm"
                      className={`text-xs ${selectedBookingTime === time ? "bg-gray-800 text-white" : ""}`}
                      onClick={() => setSelectedBookingTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowBookingOverlay(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-gray-800 hover:bg-gray-900 text-white"
                  onClick={() => {
                    setShowBookingOverlay(false)
                    setShowConfirmationPopup(true)
                  }}
                  disabled={!selectedBookingDate || !selectedBookingTime}
                >
                  Continuar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConfirmationPopup && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Confirmar turno</h3>
                <p className="text-gray-600">¿Querés confirmar el turno?</p>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowConfirmationPopup(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => {
                    setShowConfirmationPopup(false)
                    setShowPaymentMethods(true)
                  }}
                >
                  Confirmar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPaymentMethods && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Medios de pago</h2>

              <div className="space-y-3 mb-6">
                <Button
                  variant="outline"
                  className="w-full h-14 justify-start text-left bg-transparent"
                  onClick={() => {
                    setSelectedPaymentMethod("efectivo")
                    setShowPaymentMethods(false)
                    setShowPaymentSuccess(true)
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">$</span>
                    </div>
                    <span className="font-medium">Efectivo</span>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full h-14 justify-start text-left bg-transparent"
                  onClick={() => {
                    setSelectedPaymentMethod("debito")
                    setShowPaymentMethods(false)
                    setShowCardForm(true)
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="font-medium">Tarjeta de débito</span>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="w-full h-14 justify-start text-left bg-transparent"
                  onClick={() => {
                    setSelectedPaymentMethod("mercadopago")
                    setShowPaymentMethods(false)
                    setShowPaymentSuccess(true)
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-yellow-600 font-bold">MP</span>
                    </div>
                    <span className="font-medium">Mercado Pago</span>
                  </div>
                </Button>
              </div>

              <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowPaymentMethods(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}

      {showCardForm && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Datos de la tarjeta</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Número de tarjeta</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={cardData.number}
                    onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                  />
                </div>

                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vencimiento</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      value={cardData.expiry}
                      onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del titular</label>
                  <input
                    type="text"
                    placeholder="Juan Pérez"
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={cardData.name}
                    onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowCardForm(false)}>
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => {
                    setShowCardForm(false)
                    setShowPaymentSuccess(true)
                  }}
                >
                  Pagar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showPaymentSuccess && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">¡Pago correcto!</h3>
              <p className="text-gray-600 mb-6">Turno asignado correctamente</p>

              <Button
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => {
                  setShowPaymentSuccess(false)
                  setShowBookingOverlay(false)
                  setClientActiveTab("agenda")
                  setFlow("home")
                }}
              >
                Ver calendario
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom tab bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <Home className="h-5 w-5" />
            <span className="text-xs">Inicio</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center gap-1">
            <User className="h-5 w-5" />
            <span className="text-xs">Perfil</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

function ClientProfile({ setFlow }: { setFlow: (flow: string) => void }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3 mb-4">
          <Button variant="ghost" size="sm" onClick={() => setFlow("home")}>
            ← Volver
          </Button>
          <h1 className="text-xl font-bold">Mi Perfil</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-primary">JP</span>
              </div>
              <h2 className="text-xl font-semibold">Juan Pérez</h2>
              <p className="text-muted-foreground">juanperez@test.com</p>
            </div>

            <Button variant="outline" className="w-full bg-transparent">
              Editar perfil
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Historial</h3>
            <Button
              variant="outline"
              className="w-full bg-transparent justify-start"
              onClick={() => setFlow("transactions")}
            >
              <span className="mr-3">💳</span>
              Historial de pagos
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function TransactionsScreen({ setFlow }: { setFlow: (flow: string) => void }) {
  const transactions = [
    { id: 1, provider: "Fulanito", service: "Pintor", date: "15 May 2025", time: "14:30", amount: 20000 },
    { id: 2, provider: "Fulanito", service: "Plomero", date: "12 May 2025", time: "10:15", amount: 20000 },
    { id: 3, provider: "Fulanito", service: "Electricista", date: "08 May 2025", time: "16:45", amount: 20000 },
    { id: 4, provider: "Fulanito", service: "Jardinero", date: "05 May 2025", time: "09:00", amount: 20000 },
    { id: 5, provider: "Fulanito", service: "Limpieza", date: "02 May 2025", time: "11:30", amount: 20000 },
    { id: 6, provider: "Fulanito", service: "Carpintero", date: "28 Apr 2025", time: "15:20", amount: 20000 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setFlow("profile")}>
            ←
          </Button>
          <h1 className="text-xl font-bold">Transacciones</h1>
        </div>
      </div>

      {/* Transactions List */}
      <div className="p-4 space-y-3">
        {transactions.map((transaction) => (
          <Card key={transaction.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                {/* Profile Icon */}
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-gray-600">👤</span>
                </div>

                {/* Transaction Details */}
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Pagaste a {transaction.provider}</p>
                  <p className="text-sm text-gray-500">
                    {transaction.service} • {transaction.date} {transaction.time}
                  </p>
                </div>

                {/* Amount */}
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${transaction.amount.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex justify-around py-2">
          <button onClick={() => setFlow("home")} className="flex flex-col items-center py-2 px-4">
            <div className="text-gray-400 mb-1">🏠</div>
            <span className="text-xs text-gray-400">Inicio</span>
          </button>
          <button onClick={() => setFlow("home")} className="flex flex-col items-center py-2 px-4">
            <div className="text-gray-400 mb-1">📅</div>
            <span className="text-xs text-gray-400">Agenda</span>
          </button>
          <button onClick={() => setFlow("profile")} className="flex flex-col items-center py-2 px-4">
            <div className="text-primary mb-1">👤</div>
            <span className="text-xs text-primary">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function BookingCalendar({
  service,
  setFlow,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
}: {
  service: any
  setFlow: (flow: string) => void
  selectedDate: string
  setSelectedDate: (date: string) => void
  selectedTime: string
  setSelectedTime: (time: string) => void
}) {
  // This component is not currently used in the flow but keeping it for potential future use
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">Reservar {service?.name}</h1>
        <p>Componente de calendario de reservas</p>
        <Button onClick={() => setFlow("home")} className="mt-4">
          Volver
        </Button>
      </div>
    </div>
  )
}

function PaymentScreen({
  service,
  selectedDate,
  selectedTime,
  setFlow,
}: {
  service: any
  selectedDate: string
  selectedTime: string
  setFlow: (flow: string) => void
}) {
  // This component is not currently used in the flow but keeping it for potential future use
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">Pago para {service?.name}</h1>
        <p>Fecha: {selectedDate}</p>
        <p>Hora: {selectedTime}</p>
        <Button onClick={() => setFlow("home")} className="mt-4">
          Volver
        </Button>
      </div>
    </div>
  )
}
