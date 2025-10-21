import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/placeholder.svg?height=800&width=1600&query=abstract+architectural+pattern)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">
              Готовы найти свой идеальный дом?
            </h2>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Оставьте заявку, и наш специалист свяжется с вами в течение 15 минут
            </p>
          </div>

          <Card className="p-8 bg-background/95 backdrop-blur-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Ваше имя" className="h-12" />
                <Input type="tel" placeholder="Номер телефона" className="h-12" />
              </div>
              <Input placeholder="Что вас интересует?" className="h-12" />
              <Button size="lg" className="w-full h-12 text-base">
                Получить консультацию
              </Button>
            </form>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 pt-8 border-t border-border">
              <span className="text-sm text-muted-foreground">Или свяжитесь с нами:</span>
              <div className="flex items-center gap-3">
                <a href="https://wa.me/996557008800" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                </a>
                <a href="tel:+996557008800">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Phone className="w-4 h-4" />
                    Позвонить
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
