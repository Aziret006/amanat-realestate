"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CityShowcaseSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  const slides = [
    {
      image: "/act-building-central-park-exterior.jpg",
      title: "ACT Building Central Park",
      description: "Премиальный жилой комплекс с развитой инфраструктурой",
    },
    {
      image: "/modern-office-complex-glass-architecture.jpg",
      title: "Бизнес-центры класса А",
      description: "Современные офисные здания с панорамным остеклением",
    },
    {
      image: "/luxury-residential-towers-night-view.jpg",
      title: "Элитные жилые комплексы",
      description: "Высотные здания с видом на город и горы",
    },
    {
      image: "/new-city-asanbai-residential-complex.jpg",
      title: "New City Асанбай",
      description: "Современный жилой комплекс с европейской планировкой",
    },
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-20 bg-zinc-800">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Лучшие районы <span className="text-primary">Бишкека</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Откройте для себя самые престижные и комфортные районы столицы
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Slider Container */}
          <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  currentSlide === index
                    ? "opacity-100 translate-x-0"
                    : index < currentSlide
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center brightness-110"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-zinc-900/20 to-transparent" />
                </div>

                {/* Slide Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <div className="max-w-2xl">
                    <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">{slide.title}</h3>
                    <p className="text-lg text-gray-200 mb-6">{slide.description}</p>
                    <Button size="lg" className="gap-2">
                      Смотреть объекты
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center hover:bg-white transition-all hover:scale-110 text-gray-900"
            aria-label="Предыдущий слайд"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center hover:bg-white transition-all hover:scale-110 text-gray-900"
            aria-label="Следующий слайд"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "bg-primary w-12" : "bg-muted-foreground/30 w-8 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Перейти к слайду ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
