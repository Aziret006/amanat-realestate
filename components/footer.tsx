import Link from "next/link"
import { Instagram, MessageCircle, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-background text-foreground rounded-lg flex items-center justify-center">
                <span className="font-serif text-2xl font-bold">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold">AMANAT</span>
                <span className="text-xs text-background/70">Недвижимость</span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Агентство недвижимости премиум-класса. 7 лет на рынке, более 8000 довольных клиентов.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/amanat_nedvijimost"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/996557008800"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">Навигация</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-background/70 hover:text-background transition-colors text-sm">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="text-background/70 hover:text-background transition-colors text-sm">
                  Каталог
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-background/70 hover:text-background transition-colors text-sm">
                  О компании
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-background/70 hover:text-background transition-colors text-sm">
                  Услуги
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-background transition-colors text-sm">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">Услуги</h3>
            <ul className="space-y-3">
              <li className="text-background/70 text-sm">Продажа квартир</li>
              <li className="text-background/70 text-sm">Аренда недвижимости</li>
              <li className="text-background/70 text-sm">Юридическое сопровождение</li>
              <li className="text-background/70 text-sm">Оценка недвижимости</li>
              <li className="text-background/70 text-sm">Консультации</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">Контакты</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-background/70 flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+996557008800"
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    +996 557 008 800
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-background/70 flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href="https://wa.me/996557008800"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="w-5 h-5 text-background/70 flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href="https://instagram.com/amanat_nedvijimost"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    @amanat_nedvijimost
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-background/70 flex-shrink-0 mt-0.5" />
                <div className="text-background/70 text-sm">Бишкек, Кыргызстан</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/70 text-sm">© 2025 AMANAT. Все права защищены.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-background/70 hover:text-background transition-colors text-sm">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="text-background/70 hover:text-background transition-colors text-sm">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
