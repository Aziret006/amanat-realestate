"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const cityImages = [
    {
      url: "/modern-business-center-glass-facade.jpg",
      alt: "Современный бизнес-центр",
    },
    {
      url: "/luxury-residential-complex-evening.jpg",
      alt: "Премиальный жилой комплекс",
    },
    {
      url: "/office-towers-downtown-skyline.jpg",
      alt: "Офисные башни в центре",
    },
    {
      url: "/elite-apartment-building-architecture.jpg",
      alt: "Элитная архитектура",
    },
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % cityImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [cityImages.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {cityImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${image.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed", 
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div> 
      ))}

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {cityImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-primary w-8" : "bg-foreground/30 hover:bg-foreground/50"
            }`}
            aria-label={`Перейти к слайду ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary">7 лет на рынке • 8000+ клиентов</span>
          </div>

          {/* Main Heading */}
          <h1
            className={`font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-balance">Найдите дом</span>
            <br />
            <span className="text-balance text-primary">вашей мечты</span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Премиальная недвижимость в лучших жилых комплексах Бишкека. Профессиональное сопровождение на всех этапах
            сделки.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button size="lg" className="gap-2 text-base px-8 py-6 group">
              Смотреть каталог
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-base px-8 py-6 bg-transparent">
              <Play className="w-5 h-5" />
              Виртуальный тур
            </Button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto transition-all duration-1000 delay-800 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">238K+</div>
              <div className="text-sm text-muted-foreground">Подписчиков</div>
            </div>
            <div className="text-center border-x border-border">
              <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">8000+</div>
              <div className="text-sm text-muted-foreground">Довольных клиентов</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">7</div>
              <div className="text-sm text-muted-foreground">Лет опыта</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-foreground/30 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
