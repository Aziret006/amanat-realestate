"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Square, ArrowRight } from "lucide-react"
import Image from "next/image"

interface Property {
  id: string
  title: string
  location: string
  complex: string
  price: string
  area: string
  rooms: string
  image: string
  badge?: string
}

const properties: Property[] = [
  {
    id: "1",
    title: '2К квартира в ЖК "Чатыр Кол"',
    location: "Бишкек",
    complex: 'ЖК "Чатыр Кол"',
    price: "120 000 $",
    area: "70 м²",
    rooms: "2",
    image: "/modern-apartment-hallway-interior.jpg",
    badge: "Новинка",
  },
  {
    id: "2",
    title: '3К квартира в ЖК "Джал Центр"',
    location: "Бишкек",
    complex: 'ЖК "Джал Центр"',
    price: "154 000 $",
    area: "100 м²",
    rooms: "3",
    image: "/modern-dining-room-wooden-floor.jpg",
  },
  {
    id: "3",
    title: "2К квартира в NEW CITY",
    location: "Асанбай",
    complex: "NEW CITY",
    price: "108 000 $",
    area: "66 м²",
    rooms: "2",
    image: "/modern-bedroom-interior-dark.jpg",
    badge: "Срочно",
  },
  {
    id: "4",
    title: "4К квартира у Республиканской больницы",
    location: "Бишкек",
    complex: "Элитный комплекс",
    price: "335 000 $",
    area: "211 м²",
    rooms: "4",
    image: "/luxury-apartment-interior-dark-elegant.jpg",
  },
  {
    id: "5",
    title: "3К квартира в Елисейских полях",
    location: "Асанбай",
    complex: "Елисейские поля",
    price: "1 800 $/м²",
    area: "116 м²",
    rooms: "3",
    image: "/luxury-apartment-exterior.png",
  },
  {
    id: "6",
    title: "Квартира в ACT Building Central Park",
    location: "Бишкек",
    complex: "ACT Building",
    price: "По запросу",
    area: "От 50 м²",
    rooms: "1-3",
    image: "/luxury-apartment-building-central-park.jpg",
    badge: "Премиум",
  },
]

export function FeaturedProperties() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4">
            Избранные объекты
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Премиальная недвижимость для вас
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Тщательно отобранные объекты в лучших жилых комплексах Бишкека. Каждая квартира проверена и готова к
            просмотру.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property, index) => (
            <Card
              key={property.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {property.badge && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">{property.badge}</Badge>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{property.complex}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{property.rooms}К</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="w-4 h-4" />
                    <span>{property.area}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Цена</div>
                    <div className="font-serif text-2xl font-bold text-primary">{property.price}</div>
                  </div>
                  <Button size="sm" variant="ghost" className="gap-2 group/btn">
                    Подробнее
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="gap-2 group bg-transparent">
            Смотреть все объекты
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
