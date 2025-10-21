import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Users, Building2, TrendingUp, Shield, Heart, Target, Zap } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function AboutContent() {
  const stats = [
    { icon: Users, value: "8000+", label: "Довольных клиентов" },
    { icon: Building2, value: "500+", label: "Объектов продано" },
    { icon: Award, value: "7 лет", label: "На рынке" },
    { icon: TrendingUp, value: "98%", label: "Успешных сделок" },
  ]

  const values = [
    {
      icon: Shield,
      title: "Надежность",
      description: "Юридическая чистота каждой сделки и полное сопровождение на всех этапах",
    },
    {
      icon: Heart,
      title: "Забота о клиентах",
      description: "Индивидуальный подход и внимание к каждому клиенту",
    },
    {
      icon: Target,
      title: "Профессионализм",
      description: "Опытные специалисты с глубоким знанием рынка недвижимости",
    },
    {
      icon: Zap,
      title: "Эффективность",
      description: "Быстрое решение задач и оперативное оформление документов",
    },
  ]

  const team = [
    {
      name: "Алексей Иванов",
      role: "Генеральный директор",
      image: "/team-member-ceo.jpg",
      description: "15 лет опыта в сфере недвижимости",
    },
    {
      name: "Мария Петрова",
      role: "Руководитель отдела продаж",
      image: "/team-member-sales.jpg",
      description: "Более 200 успешных сделок",
    },
    {
      name: "Дмитрий Сидоров",
      role: "Юрист",
      image: "/team-member-lawyer.jpg",
      description: "Специалист по сопровождению сделок",
    },
  ]

  return (
    <section className="pt-32 pb-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <Badge variant="outline" className="mb-4">
            О компании
          </Badge>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            AMANAT — ваш надежный партнер в мире недвижимости
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Мы помогаем людям находить дом их мечты уже более 7 лет. Наша миссия — сделать процесс покупки и продажи
            недвижимости простым, прозрачным и комфортным.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="font-serif text-4xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <Badge variant="outline" className="mb-4">
              Наша история
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              От небольшого офиса до ведущего агентства
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                AMANAT начал свою деятельность в 2018 году с небольшого офиса и команды из трех человек. Наша цель была
                проста — предоставлять честные и профессиональные услуги в сфере недвижимости.
              </p>
              <p>
                За годы работы мы выросли в одно из ведущих агентств недвижимости в Бишкеке. Мы помогли более 8000
                семьям найти свой идеальный дом и провели сотни успешных сделок.
              </p>
              <p>
                Сегодня AMANAT — это команда профессионалов, которые знают рынок недвижимости изнутри и всегда готовы
                помочь вам сделать правильный выбор.
              </p>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/modern-office-building-exterior.jpg" alt="AMANAT офис" fill className="object-cover" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4">
              Наши ценности
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Принципы, которыми мы руководствуемся
            </h2>
            <p className="text-lg text-muted-foreground">
              Наши ценности определяют то, как мы работаем и взаимодействуем с клиентами
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="p-6 border-0 shadow-lg hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="outline" className="mb-4">
              Наша команда
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Профессионалы своего дела
            </h2>
            <p className="text-lg text-muted-foreground">
              Познакомьтесь с экспертами, которые помогут вам найти идеальную недвижимость
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow group">
                <div className="relative h-80 bg-muted overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold mb-1">{member.name}</h3>
                  <div className="text-sm text-primary mb-3">{member.role}</div>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="p-12 text-center bg-gradient-to-br from-primary/5 to-accent/5 border-0 shadow-lg">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Готовы начать поиск недвижимости?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Свяжитесь с нами сегодня, и мы поможем вам найти идеальный дом или выгодно продать вашу недвижимость
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalog">
              <Button size="lg" className="w-full sm:w-auto">
                Смотреть каталог
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Связаться с нами
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </section>
  )
}
