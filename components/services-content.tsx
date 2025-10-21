import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Home, Key, FileText, Calculator, Users, TrendingUp, Shield, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function ServicesContent() {
  const services = [
    {
      icon: Home,
      title: "Продажа недвижимости",
      description: "Помощь в продаже квартир, домов и коммерческой недвижимости по лучшей цене",
      features: [
        "Оценка рыночной стоимости",
        "Профессиональная фотосъемка",
        "Размещение на всех площадках",
        "Организация просмотров",
        "Переговоры с покупателями",
      ],
      image: "/service-selling-property.jpg",
    },
    {
      icon: Key,
      title: "Покупка недвижимости",
      description: "Подбор идеального объекта согласно вашим требованиям и бюджету",
      features: [
        "Анализ ваших потребностей",
        "Подбор подходящих вариантов",
        "Организация просмотров",
        "Проверка юридической чистоты",
        "Помощь в переговорах",
      ],
      image: "/service-buying-property.jpg",
    },
    {
      icon: FileText,
      title: "Юридическое сопровождение",
      description: "Полное юридическое сопровождение сделок с недвижимостью",
      features: [
        "Проверка документов",
        "Составление договоров",
        "Регистрация сделки",
        "Сопровождение в госорганах",
        "Консультации юриста",
      ],
      image: "/service-legal-support.jpg",
    },
    {
      icon: Calculator,
      title: "Оценка недвижимости",
      description: "Профессиональная оценка рыночной стоимости вашей недвижимости",
      features: [
        "Анализ рынка",
        "Сравнение аналогов",
        "Учет всех факторов",
        "Официальный отчет",
        "Рекомендации по цене",
      ],
      image: "/service-property-valuation.jpg",
    },
    {
      icon: Users,
      title: "Консультации",
      description: "Экспертные консультации по всем вопросам недвижимости",
      features: [
        "Анализ рынка",
        "Инвестиционные советы",
        "Налоговые вопросы",
        "Планирование покупки",
        "Стратегия продажи",
      ],
      image: "/service-consultation.jpg",
    },
    {
      icon: TrendingUp,
      title: "Инвестиции в недвижимость",
      description: "Помощь в выборе объектов для инвестирования с максимальной доходностью",
      features: [
        "Анализ инвестиционной привлекательности",
        "Расчет доходности",
        "Подбор объектов",
        "Управление портфелем",
        "Стратегия развития",
      ],
      image: "/service-investment.jpg",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Консультация",
      description: "Обсуждаем ваши потребности и цели",
    },
    {
      step: "02",
      title: "Подбор вариантов",
      description: "Находим подходящие объекты",
    },
    {
      step: "03",
      title: "Просмотры",
      description: "Организуем показы недвижимости",
    },
    {
      step: "04",
      title: "Сделка",
      description: "Оформляем все документы",
    },
  ]

  const benefits = [
    "Бесплатная первичная консультация",
    "Прозрачные условия сотрудничества",
    "Индивидуальный подход к каждому клиенту",
    "Работаем без выходных",
    "Гарантия юридической чистоты",
    "Поддержка после сделки",
  ]

  return (
    <section className="pt-32 pb-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <Badge variant="outline" className="mb-4">
            Наши услуги
          </Badge>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Полный спектр услуг в сфере недвижимости
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            От поиска идеального объекта до полного юридического сопровождения сделки — мы берем на себя все заботы
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16 mb-24">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow ${
                index % 2 === 0 ? "" : ""
              }`}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 0 ? "" : "lg:grid-flow-dense"}`}>
                {/* Image */}
                <div className={`relative h-80 lg:h-auto bg-muted ${index % 2 === 0 ? "" : "lg:col-start-2"}`}>
                  <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
                </div>

                {/* Content */}
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? "" : "lg:col-start-1"}`}>
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button className="gap-2 group w-full sm:w-auto">
                      Заказать услугу
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Process */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4">
              Как мы работаем
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Простой и прозрачный процесс
            </h2>
            <p className="text-lg text-muted-foreground">Четыре простых шага от первого звонка до получения ключей</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <Card key={index} className="p-6 border-0 shadow-lg relative">
                <div className="text-6xl font-serif font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="font-serif text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4">
              Преимущества
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Почему выбирают нас
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-foreground font-medium pt-2">{benefit}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="p-12 text-center bg-gradient-to-br from-primary/5 to-accent/5 border-0 shadow-lg">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Нужна консультация?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Свяжитесь с нами для бесплатной консультации. Мы ответим на все ваши вопросы и поможем выбрать подходящую
            услугу
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/996557008800" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto">
                Написать в WhatsApp
              </Button>
            </a>
            <a href="tel:+996557008800">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Позвонить
              </Button>
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
