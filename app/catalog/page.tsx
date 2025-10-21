import { Header } from "@/components/header"
import { PropertyCatalog } from "@/components/property-catalog"
import { Footer } from "@/components/footer"

export default function CatalogPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <PropertyCatalog />
      <Footer />
    </main>
  )
}
