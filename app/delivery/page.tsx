"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Star, Truck, ChevronRight } from "lucide-react"

export default function DeliveryStartPage() {
  const router = useRouter()

  const restaurantInfo = {
    name: "Spice Garden Restaurant",
    rating: 4.5,
    reviews: 1250,
    deliveryTime: "30-40 mins",
    deliveryFee: "Free",
    minOrder: 199,
    address: "123 Food Street, Sector 18, Noida",
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/hey-paytm-logo.png" alt="Hey Paytm" className="w-10 h-10 rounded-lg" />
              <div>
                <h1 className="font-bold text-lg">Delivery</h1>
                <p className="text-xs text-muted-foreground">Order food online</p>
              </div>
            </div>
            <Badge className="bg-green-600">Open</Badge>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Card className="overflow-hidden mb-6 shadow-lg">
          <div className="relative h-48">
            <img src="/indian-food-platter.jpg" alt="Restaurant" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-2xl font-bold text-white mb-1">{restaurantInfo.name}</h2>
              <div className="flex items-center gap-2 text-white text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{restaurantInfo.rating}</span>
                </div>
                <span>•</span>
                <span>{restaurantInfo.reviews} reviews</span>
              </div>
            </div>
          </div>

          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <Clock className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                <div className="text-sm font-medium">{restaurantInfo.deliveryTime}</div>
                <div className="text-xs text-muted-foreground">Delivery time</div>
              </div>
              <div className="text-center">
                <Truck className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
                <div className="text-sm font-medium">{restaurantInfo.deliveryFee}</div>
                <div className="text-xs text-muted-foreground">Delivery fee</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium">₹{restaurantInfo.minOrder}</div>
                <div className="text-xs text-muted-foreground">Min order</div>
              </div>
            </div>

            <div className="flex items-start gap-2 mb-6 p-3 bg-muted rounded-lg">
              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
              <p className="text-sm text-muted-foreground">{restaurantInfo.address}</p>
            </div>

            <Button className="w-full h-12 text-base font-medium" onClick={() => router.push("/delivery/menu")}>
              View Menu & Order
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-2">Live Order Tracking</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Track your order in real-time from kitchen to your doorstep
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-2">Contactless Delivery</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Safe and hygienic delivery with no-contact option available
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
