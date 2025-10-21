"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Send } from "lucide-react"

export function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send the form data to a server
    console.log("Form submitted:", formData)
    alert("Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.")
    setFormData({ name: "", phone: "", email: "", subject: "", message: "" })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Телефон",
      details: ["+996 557 008 800"],
      link: "tel:+996557008800",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["+996 557 008 800"],
      link: "https://wa.me/996557008800",
    },
    {
      icon: Instagram,
      title: "Instagram",
      details: ["@amanat_nedvijimost"],
      link: "https://instagram.com/amanat_nedvijimost",
    },
    {
      icon: MapPin,
      title: "Адрес",
      details: ["Бишкек, Кыргызстан", "ул. Чуй 123"],
      link: null,
    },
    {
      icon: Clock,
      title: "Режим работы",
      details: ["Пн-Пт: 9:00 - 19:00", "Сб-Вс: 10:00 - 17:00"],
      link: null,
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@amanat.kg"],
      link: "mailto:info@amanat.kg",
    },
  ]

  return (
    <section className="pt-32 pb-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Контакты
          </Badge>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Свяжитесь с нами
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Мы всегда рады ответить на ваши вопросы и помочь найти идеальную недвижимость
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <Card key={index} className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <info.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-lg font-bold mb-3">{info.title}</h3>
              <div className="space-y-1">
                {info.details.map((detail, detailIndex) =>
                  info.link ? (
                    <a
                      key={detailIndex}
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {detail}
                    </a>
                  ) : (
                    <p key={detailIndex} className="text-muted-foreground text-sm">
                      {detail}
                    </p>
                  ),
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 border-0 shadow-lg">
            <h2 className="font-serif text-2xl font-bold mb-2">Отправьте нам сообщение</h2>
            <p className="text-muted-foreground mb-6">Заполните форму, и мы свяжемся с вами в ближайшее время</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Ваше имя <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Телефон <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+996 XXX XXX XXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Тема обращения</Label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) => setFormData({ ...formData, subject: value })}
                >
                  <SelectTrigger id="subject">
                    <SelectValue placeholder="Выберите тему" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="buy">Покупка недвижимости</SelectItem>
                    <SelectItem value="sell">Продажа недвижимости</SelectItem>
                    <SelectItem value="rent">Аренда</SelectItem>
                    <SelectItem value="valuation">Оценка недвижимости</SelectItem>
                    <SelectItem value="consultation">Консультация</SelectItem>
                    <SelectItem value="other">Другое</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">
                  Сообщение <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  placeholder="Расскажите подробнее о вашем запросе..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <Button type="submit" className="w-full gap-2" size="lg">
                <Send className="w-4 h-4" />
                Отправить сообщение
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Нажимая кнопку, вы соглашаетесь с{" "}
                <a href="/privacy" className="underline hover:text-foreground">
                  политикой конфиденциальности
                </a>
              </p>
            </form>
          </Card>

          {/* Map and Quick Actions */}
          <div className="space-y-6">
            {/* Map */}
            <Card className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-80 bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.0861614890896!2d74.58547931549654!3d42.87462790915447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7dc91b3c881%3A0x492ebaf4b4f3c54!2sBishkek%2C%20Kyrgyzstan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="AMANAT офис на карте"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-bold mb-2">Наш офис</h3>
                <p className="text-muted-foreground text-sm mb-4">Бишкек, ул. Чуй 123</p>
                <a
                  href="https://maps.google.com/?q=Bishkek,Kyrgyzstan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm hover:underline"
                >
                  Открыть в Google Maps →
                </a>
              </div>
            </Card>

            {/* Quick Contact */}
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-0 shadow-lg">
              <h3 className="font-serif text-xl font-bold mb-4">Нужна срочная консультация?</h3>
              <p className="text-muted-foreground mb-6">Свяжитесь с нами прямо сейчас удобным способом</p>
              <div className="space-y-3">
                <a href="https://wa.me/996557008800" target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full gap-2" size="lg">
                    <MessageCircle className="w-5 h-5" />
                    Написать в WhatsApp
                  </Button>
                </a>
                <a href="tel:+996557008800" className="block">
                  <Button variant="outline" className="w-full gap-2 bg-transparent" size="lg">
                    <Phone className="w-5 h-5" />
                    Позвонить сейчас
                  </Button>
                </a>
              </div>
            </Card>

            {/* FAQ */}
            <Card className="p-6 border-0 shadow-lg">
              <h3 className="font-serif text-xl font-bold mb-4">Часто задаваемые вопросы</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-1">Как быстро вы отвечаете?</h4>
                  <p className="text-sm text-muted-foreground">
                    Мы стараемся отвечать в течение 15 минут в рабочее время
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Консультация платная?</h4>
                  <p className="text-sm text-muted-foreground">Первичная консультация всегда бесплатная</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Работаете ли вы в выходные?</h4>
                  <p className="text-sm text-muted-foreground">Да, мы работаем 7 дней в неделю</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
