import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Search className="w-12 h-12 text-muted-foreground" />
        </div>
        <h1 className="font-serif text-4xl font-bold mb-4">Объект не найден</h1>
        <p className="text-muted-foreground mb-8">
          К сожалению, запрашиваемый объект недвижимости не найден. Возможно, он был продан или снят с продажи.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="outline" className="gap-2 w-full sm:w-auto bg-transparent">
              <Home className="w-4 h-4" />
              На главную
            </Button>
          </Link>
          <Link href="/catalog">
            <Button className="gap-2 w-full sm:w-auto">
              <Search className="w-4 h-4" />
              Смотреть каталог
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
