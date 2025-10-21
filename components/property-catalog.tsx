"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Bed, Square, ArrowRight, SlidersHorizontal, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Property {
  id: string
  title: string
  location: string
  complex: string
  price: number
  priceDisplay: string
  area: number
  rooms: number
  image: string
  badge?: string
  type: "apartment" | "house" | "land"
}

const allProperties: Property[] = [
  {
    id: "1",
    title: '2К квартира в ЖК "Чатыр Кол"',
    location: "Бишкек",
    complex: 'ЖК "Чатыр Кол"',
    price: 120000,
    priceDisplay: "120 000 $",
    area: 70,
    rooms: 2,
    image: "/modern-apartment-hallway-interior.jpg",
    badge: "Новинка",
    type: "apartment",
  },
  {
    id: "2",
    title: '3К квартира в ЖК "Джал Центр"',
    location: "Бишкек",
    complex: 'ЖК "Джал Центр"',
    price: 154000,
    priceDisplay: "154 000 $",
    area: 100,
    rooms: 3,
    image: "/modern-dining-room-wooden-floor.jpg",
    type: "apartment",
  },
  {
    id: "3",
    title: "2К квартира в NEW CITY",
    location: "Асанбай",
    complex: "NEW CITY",
    price: 108000,
    priceDisplay: "108 000 $",
    area: 66,
    rooms: 2,
    image: "/modern-bedroom-interior-dark.jpg",
    badge: "Срочно",
    type: "apartment",
  },
  {
    id: "4",
    title: "4К квартира у Республиканской больницы",
    location: "Бишкек",
    complex: "Элитный комплекс",
    price: 335000,
    priceDisplay: "335 000 $",
    area: 211,
    rooms: 4,
    image: "/luxury-apartment-interior-dark-elegant.jpg",
    type: "apartment",
  },
  {
    id: "5",
    title: "3К квартира в Елисейских полях",
    location: "Асанбай",
    complex: "Елисейские поля",
    price: 208800,
    priceDisplay: "1 800 $/м²",
    area: 116,
    rooms: 3,
    image: "/luxury-apartment-exterior.png",
    type: "apartment",
  },
  {
    id: "6",
    title: "Квартира в ACT Building Central Park",
    location: "Бишкек",
    complex: "ACT Building",
    price: 150000,
    priceDisplay: "По запросу",
    area: 75,
    rooms: 2,
    image: "/luxury-apartment-building-central-park.jpg",
    badge: "Премиум",
    type: "apartment",
  },
  {
    id: "7",
    title: "1К квартира в ЖК Асанбай",
    location: "Асанбай",
    complex: "ЖК Асанбай",
    price: 65000,
    priceDisplay: "65 000 $",
    area: 45,
    rooms: 1,
    image: "/modern-studio-apartment.png",
    type: "apartment",
  },
  {
    id: "8",
    title: "Студия в центре города",
    location: "Бишкек",
    complex: "Центральный район",
    price: 55000,
    priceDisplay: "55 000 $",
    area: 35,
    rooms: 1,
    image: "/cozy-studio-apartment.png",
    badge: "Новинка",
    type: "apartment",
  },
  {
    id: "9",
    title: "Загородный дом с участком",
    location: "Кара-Балта",
    complex: "Коттеджный поселок",
    price: 280000,
    priceDisplay: "280 000 $",
    area: 250,
    rooms: 5,
    image: "/luxury-suburban-house-exterior.jpg",
    type: "house",
  },
  {
    id: "10",
    title: "Таунхаус в закрытом поселке",
    location: "Бишкек",
    complex: "Премиум Village",
    price: 195000,
    priceDisplay: "195 000 $",
    area: 180,
    rooms: 4,
    image: "/modern-townhouse-exterior.png",
    badge: "Премиум",
    type: "house",
  },
  {
    id: "11",
    title: "Земельный участок под застройку",
    location: "Чуй",
    complex: "Коттеджный поселок",
    price: 45000,
    priceDisplay: "45 000 $",
    area: 10,
    rooms: 0,
    image: "/land-plot-for-construction.jpg",
    type: "land",
  },
  {
    id: "12",
    title: "Участок с коммуникациями",
    location: "Бишкек",
    complex: "Новый район",
    price: 75000,
    priceDisplay: "75 000 $",
    area: 8,
    rooms: 0,
    image: "/prepared-land-plot-with-utilities.jpg",
    badge: "Срочно",
    type: "land",
  },
]

export function PropertyCatalog() {
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    type: "all",
    location: "all",
    rooms: "all",
    minPrice: "",
    maxPrice: "",
    minArea: "",
    maxArea: "",
  })

  // Filter properties based on selected filters
  const filteredProperties = useMemo(() => {
    return allProperties.filter((property) => {
      // Type filter
      if (filters.type !== "all" && property.type !== filters.type) return false

      // Location filter
      if (filters.location !== "all" && property.location !== filters.location) return false

      // Rooms filter
      if (filters.rooms !== "all") {
        const roomsFilter = Number.parseInt(filters.rooms)
        if (roomsFilter === 4) {
          if (property.rooms < 4) return false
        } else {
          if (property.rooms !== roomsFilter) return false
        }
      }

      // Price range filter
      if (filters.minPrice && property.price < Number.parseInt(filters.minPrice)) return false
      if (filters.maxPrice && property.price > Number.parseInt(filters.maxPrice)) return false

      // Area range filter
      if (filters.minArea && property.area < Number.parseInt(filters.minArea)) return false
      if (filters.maxArea && property.area > Number.parseInt(filters.maxArea)) return false

      return true
    })
  }, [filters])

  const resetFilters = () => {
    setFilters({
      type: "all",
      location: "all",
      rooms: "all",
      minPrice: "",
      maxPrice: "",
      minArea: "",
      maxArea: "",
    })
  }

  const activeFiltersCount = Object.values(filters).filter((value) => value !== "all" && value !== "").length

  return (
    <section className="pt-32 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <Badge variant="outline" className="mb-4">
            Каталог недвижимости
          </Badge>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Найдите свою идеальную недвижимость
              </h1>
              <p className="text-lg text-muted-foreground">
                {filteredProperties.length} {filteredProperties.length === 1 ? "объект" : "объектов"} доступно
              </p>
            </div>
            <Button
              variant="outline"
              className="gap-2 w-full md:w-auto bg-transparent"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Фильтры
              {activeFiltersCount > 0 && (
                <Badge variant="default" className="ml-1">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <Card className="p-6 mb-8 border-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl font-bold">Фильтры поиска</h3>
              <div className="flex items-center gap-2">
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={resetFilters} className="gap-2">
                    <X className="w-4 h-4" />
                    Сбросить
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Type Filter */}
              <div className="space-y-2">
                <Label>Тип недвижимости</Label>
                <Select value={filters.type} onValueChange={(value) => setFilters({ ...filters, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    <SelectItem value="apartment">Квартиры</SelectItem>
                    <SelectItem value="house">Дома</SelectItem>
                    <SelectItem value="land">Участки</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Location Filter */}
              <div className="space-y-2">
                <Label>Район</Label>
                <Select value={filters.location} onValueChange={(value) => setFilters({ ...filters, location: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все районы</SelectItem>
                    <SelectItem value="Бишкек">Бишкек</SelectItem>
                    <SelectItem value="Асанбай">Асанбай</SelectItem>
                    <SelectItem value="Кара-Балта">Кара-Балта</SelectItem>
                    <SelectItem value="Чуй">Чуй</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Rooms Filter */}
              <div className="space-y-2">
                <Label>Количество комнат</Label>
                <Select value={filters.rooms} onValueChange={(value) => setFilters({ ...filters, rooms: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Любое</SelectItem>
                    <SelectItem value="1">1 комната</SelectItem>
                    <SelectItem value="2">2 комнаты</SelectItem>
                    <SelectItem value="3">3 комнаты</SelectItem>
                    <SelectItem value="4">4+ комнат</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <Label>Цена ($)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="От"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    placeholder="До"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  />
                </div>
              </div>

              {/* Area Range */}
              <div className="space-y-2">
                <Label>Площадь (м²)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    placeholder="От"
                    value={filters.minArea}
                    onChange={(e) => setFilters({ ...filters, minArea: e.target.value })}
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    placeholder="До"
                    value={filters.maxArea}
                    onChange={(e) => setFilters({ ...filters, maxArea: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <Link href={`/property/${property.id}`} key={property.id}>
                <Card
                  className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer h-full"
                  style={{
                    animationDelay: `${index * 50}ms`,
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
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        {property.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {property.title}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span>{property.complex}</span>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      {property.rooms > 0 && (
                        <div className="flex items-center gap-1">
                          <Bed className="w-4 h-4" />
                          <span>{property.rooms}К</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Square className="w-4 h-4" />
                        <span>{property.area} м²</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Цена</div>
                        <div className="font-serif text-2xl font-bold text-primary">{property.priceDisplay}</div>
                      </div>
                      <Button size="sm" variant="ghost" className="gap-2 group/btn">
                        Подробнее
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <SlidersHorizontal className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">Объекты не найдены</h3>
              <p className="text-muted-foreground mb-6">
                Попробуйте изменить параметры фильтрации для поиска подходящей недвижимости
              </p>
              <Button onClick={resetFilters} variant="outline">
                Сбросить фильтры
              </Button>
            </div>
          </Card>
        )}
      </div>
    </section>
  )
}
