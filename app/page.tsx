"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingBag,
  Calendar,
  Settings,
  Info,
  Clock,
  MapPin,
  Star,
  Utensils,
  Truck,
  ChevronRight,
  TrendingUp,
  Award,
  Users,
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  const [selectedService, setSelectedService] = useState<string>("")

  const restaurantInfo = {
    name: "Spice Garden Restaurant",
    rating: 4.5,
    reviews: 1250,
    address: "123 Food Street, Sector 18, Noida",
    phone: "+91 98765 43210",
    isOpen: true,
    openHours: "11:00 AM - 11:00 PM",
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/hey-paytm-logo.png" alt="Hey Paytm" className="w-12 h-12 rounded-lg" />
            <div>
              <h1 className="font-bold text-xl text-foreground">Hey Paytm</h1>
              <p className="text-xs text-muted-foreground">Voice Dining Experience</p>
            </div>
          </div>
          <Badge variant={restaurantInfo.isOpen ? "default" : "destructive"} className="text-sm px-3 py-1">
            {restaurantInfo.isOpen ? "Open Now" : "Closed"}
          </Badge>
        </div>
      </header>

      <section className="relative bg-gradient-to-b from-red-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/indian-food-platter.jpg" alt="Food" className="w-full h-full object-cover" />
        </div>

        <div className="absolute top-10 right-10 w-32 h-32 opacity-20 animate-bounce-slow hidden lg:block">
          <img src="/butter-naan.png" alt="Naan" className="w-full h-full object-contain" />
        </div>
        <div
          className="absolute bottom-20 left-10 w-28 h-28 opacity-20 animate-bounce-slow hidden lg:block"
          style={{ animationDelay: "0.5s" }}
        >
          <img src="/gulab-jamun-dessert.png" alt="Dessert" className="w-full h-full object-contain" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 text-balance">
            Better food for more people
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Experience authentic Indian flavors with our revolutionary voice-powered ordering system, delivered right to
            your table or doorstep
          </p>

          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">1,250+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">5,000+</div>
              <div className="text-sm text-muted-foreground">Orders Delivered</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-amber-600" />
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">4.5★</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <section className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8">How would you like to order?</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Dine-In */}
            <Card
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary"
              onClick={() => setSelectedService("dine-in")}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Utensils className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-2">Dine-In Experience</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Voice-powered ordering at your table with instant service
                </p>
                <div className="flex items-center text-primary font-medium">
                  Order Now <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </CardContent>
            </Card>

            {/* Delivery */}
            <Card
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary"
              onClick={() => router.push("/delivery")}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Truck className="w-7 h-7 text-green-600" />
                </div>
                <h4 className="text-xl font-bold mb-2">Home Delivery</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Order online and get it delivered to your doorstep
                </p>
                <div className="flex items-center text-primary font-medium">
                  Order Now <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </CardContent>
            </Card>

            {/* Takeaway */}
            <Card
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary"
              onClick={() => router.push("/takeaway")}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-7 h-7 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold mb-2">Self-Order Takeaway</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Order online, pay online, and pickup yourself
                </p>
                <div className="flex items-center text-primary font-medium">
                  Order Now <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          </div>

          {selectedService === "dine-in" && (
            <Card className="mt-6 border-primary/20 bg-red-50">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold mb-4">Select Your Table</h4>
                <div className="grid grid-cols-4 md:grid-cols-8 gap-3 mb-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((tableNum) => (
                    <Button
                      key={tableNum}
                      variant="outline"
                      className="h-20 flex flex-col bg-white hover:bg-primary hover:text-white"
                      onClick={() => router.push(`/table/${tableNum}`)}
                    >
                      <span className="font-bold">Table</span>
                      <span className="text-2xl">{tableNum}</span>
                    </Button>
                  ))}
                </div>
                <Button variant="ghost" onClick={() => setSelectedService("")}>
                  Cancel
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        <section className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Inspiration for your first order</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "Biryani", image: "/chicken-biryani-rice.jpg" },
              { name: "Paneer Tikka", image: "/paneer-tikka-grilled.jpg" },
              { name: "Dal Makhani", image: "/dal-makhani-curry.jpg" },
              { name: "Naan", image: "/butter-naan.png" },
              { name: "Lassi", image: "/mango-lassi.png" },
              { name: "Desserts", image: "/gulab-jamun-dessert.png" },
            ].map((item) => (
              <div
                key={item.name}
                className="text-center cursor-pointer group"
                onClick={() => router.push("/restaurant-info/menu")}
              >
                <div className="w-full aspect-square rounded-full overflow-hidden mb-3 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <p className="font-medium text-foreground">{item.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.push("/restaurant-info/menu")}
            >
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Info className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold mb-1">View Menu</h4>
                  <p className="text-sm text-muted-foreground">Browse our delicious offerings</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.push("/restaurant-info/reservations")}
            >
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold mb-1">Reserve Table</h4>
                  <p className="text-sm text-muted-foreground">Book your table in advance</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => router.push("/restaurant-info")}
            >
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold mb-1">Restaurant Info</h4>
                  <p className="text-sm text-muted-foreground">Location, hours & more</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <img src="/indian-restaurant-interior.png" alt="Restaurant" className="w-full h-full object-cover" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-4">{restaurantInfo.name}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{restaurantInfo.rating}</span>
                    <span className="text-muted-foreground">({restaurantInfo.reviews} reviews)</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <span className="text-muted-foreground">{restaurantInfo.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <span className="text-muted-foreground">{restaurantInfo.openHours}</span>
                  </div>
                </div>
                <Button onClick={() => router.push("/restaurant-info")} className="w-full md:w-auto">
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <Card className="border-2 border-dashed">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-muted-foreground" />
              </div>
              <h4 className="text-xl font-bold mb-2">Restaurant Dashboard</h4>
              <p className="text-muted-foreground mb-6">Access the complete restaurant management system</p>
              <Button variant="outline" onClick={() => router.push("/dashboard")}>
                Access Dashboard
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="bg-muted mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 Hey Paytm. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
