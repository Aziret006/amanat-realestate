import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Shield, Users, Award, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Проверенные объекты",
    description: "Все объекты прошли юридическую проверку и готовы к сделке",
  },
  {
    icon: Users,
    title: "8000+ довольных клиентов",
    description: "Тысячи семей уже нашли свой идеальный дом с нами",
  },
  {
    icon: Award,
    title: "7 лет опыта",
    description: "Профессиональная команда с глубоким знанием рынка",
  },
  {
    icon: TrendingUp,
    title: "Лучшие предложения",
    description: "Эксклюзивный доступ к премиальным объектам",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Почему мы
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Ваш надежный партнер в мире недвижимости
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AMANAT — это не просто агентство недвижимости. Это команда профессионалов, которая помогает людям находить
            дом мечты уже 7 лет.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-8 text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
