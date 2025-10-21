import { Header } from "@/components/header"
import { PropertyDetails } from "@/components/property-details"
import { Footer } from "@/components/footer"
import { notFound } from "next/navigation"

// Property data (in a real app, this would come from a database)
const properties = [
  {
    id: "1",
    title: '2К квартира в ЖК "Чатыр Кол"',
    location: "Бишкек",
    complex: 'ЖК "Чатыр Кол"',
    price: 120000,
    priceDisplay: "120 000 $",
    area: 70,
    rooms: 2,
    floor: 5,
    totalFloors: 12,
    images: [
      "/modern-apartment-hallway-interior.jpg",
      "/modern-dining-room-wooden-floor.jpg",
      "/modern-bedroom-interior-dark.jpg",
      "/luxury-apartment-interior-dark-elegant.jpg",
    ],
    badge: "Новинка",
    type: "apartment",
    description:
      "Просторная двухкомнатная квартира в современном жилом комплексе Чатыр Кол. Квартира расположена на 5 этаже 12-этажного дома с панорамными окнами и прекрасным видом на город. Развитая инфраструктура района, близость к школам, детским садам и торговым центрам.",
    features: [
      "Панорамные окна",
      "Современная планировка",
      "Подземная парковка",
      "Детская площадка",
      "Охраняемая территория",
      "Консьерж",
    ],
    amenities: {
      heating: "Центральное отопление",
      parking: "Подземная парковка",
      elevator: "2 лифта",
      security: "24/7 охрана",
      playground: "Детская площадка",
      gym: "Фитнес-зал",
    },
  },
  {
    id: "2",
    title: '3К квартира в ЖК "Джал Центр"',
    location: "Бишкек",
    complex: 'ЖК "Джал Центр"',
    price: 154000,
    priceDisplay: "154 000 $",
    area: 100,
    rooms: 3,
    floor: 8,
    totalFloors: 16,
    images: [
      "/modern-dining-room-wooden-floor.jpg",
      "/modern-apartment-hallway-interior.jpg",
      "/luxury-apartment-interior-dark-elegant.jpg",
      "/modern-bedroom-interior-dark.jpg",
    ],
    type: "apartment",
    description:
      "Элегантная трехкомнатная квартира в престижном ЖК Джал Центр. Квартира с качественным ремонтом, встроенной мебелью и техникой. Идеальное расположение в центре города с развитой инфраструктурой.",
    features: [
      "Качественный ремонт",
      "Встроенная мебель",
      "Бытовая техника",
      "Кондиционеры",
      "Закрытая территория",
      "Видеонаблюдение",
    ],
    amenities: {
      heating: "Автономное отопление",
      parking: "Наземная парковка",
      elevator: "3 лифта",
      security: "Видеонаблюдение",
      playground: "Детская площадка",
      gym: "Спортзал",
    },
  },
  {
    id: "3",
    title: "2К квартира в NEW CITY",
    location: "Асанбай",
    complex: "NEW CITY",
    price: 108000,
    priceDisplay: "108 000 $",
    area: 66,
    rooms: 2,
    floor: 3,
    totalFloors: 9,
    images: [
      "/modern-bedroom-interior-dark.jpg",
      "/modern-apartment-hallway-interior.jpg",
      "/modern-dining-room-wooden-floor.jpg",
    ],
    badge: "Срочно",
    type: "apartment",
    description:
      "Уютная двухкомнатная квартира в развивающемся районе Асанбай. Новый дом с современной планировкой и качественной отделкой. Отличный вариант для молодой семьи.",
    features: ["Новый дом", "Современная планировка", "Качественная отделка", "Парковка", "Детская площадка"],
    amenities: {
      heating: "Центральное отопление",
      parking: "Открытая парковка",
      elevator: "1 лифт",
      security: "Домофон",
      playground: "Детская площадка",
    },
  },
  {
    id: "4",
    title: "4К квартира у Республиканской больницы",
    location: "Бишкек",
    complex: "Элитный комплекс",
    price: 335000,
    priceDisplay: "335 000 $",
    area: 211,
    rooms: 4,
    floor: 10,
    totalFloors: 14,
    images: [
      "/luxury-apartment-interior-dark-elegant.jpg",
      "/modern-dining-room-wooden-floor.jpg",
      "/modern-bedroom-interior-dark.jpg",
      "/modern-apartment-hallway-interior.jpg",
    ],
    type: "apartment",
    description:
      "Роскошная четырехкомнатная квартира в элитном жилом комплексе. Премиальная отделка, дизайнерский ремонт, встроенная мебель и техника класса люкс. Панорамный вид на город.",
    features: [
      "Премиальная отделка",
      "Дизайнерский ремонт",
      "Мебель класса люкс",
      "Панорамный вид",
      "Консьерж-сервис",
      "Подземная парковка",
      "Фитнес-центр",
      "Бассейн",
    ],
    amenities: {
      heating: "Автономное отопление",
      parking: "Подземная парковка на 2 машины",
      elevator: "4 лифта",
      security: "24/7 охрана и консьерж",
      playground: "Детская площадка",
      gym: "Фитнес-центр и бассейн",
    },
  },
  {
    id: "5",
    title: "3К квартира в Елисейских полях",
    location: "Асанбай",
    complex: "Елисейские поля",
    price: 208800,
    priceDisplay: "1 800 $/м²",
    area: 116,
    rooms: 3,
    floor: 6,
    totalFloors: 10,
    images: [
      "/luxury-apartment-exterior.png",
      "/modern-apartment-hallway-interior.jpg",
      "/modern-dining-room-wooden-floor.jpg",
      "/modern-bedroom-interior-dark.jpg",
    ],
    type: "apartment",
    description:
      "Премиальная трехкомнатная квартира в престижном комплексе Елисейские поля. Европейская планировка, качественные материалы отделки, развитая инфраструктура комплекса.",
    features: [
      "Европейская планировка",
      "Качественная отделка",
      "Закрытая территория",
      "Ландшафтный дизайн",
      "Охрана",
      "Парковка",
    ],
    amenities: {
      heating: "Центральное отопление",
      parking: "Подземная парковка",
      elevator: "2 лифта",
      security: "24/7 охрана",
      playground: "Детская площадка",
      gym: "Фитнес-зал",
    },
  },
  {
    id: "6",
    title: "Квартира в ACT Building Central Park",
    location: "Бишкек",
    complex: "ACT Building",
    price: 150000,
    priceDisplay: "По запросу",
    area: 75,
    rooms: 2,
    floor: 12,
    totalFloors: 20,
    images: [
      "/luxury-apartment-building-central-park.jpg",
      "/modern-apartment-hallway-interior.jpg",
      "/luxury-apartment-interior-dark-elegant.jpg",
      "/modern-dining-room-wooden-floor.jpg",
    ],
    badge: "Премиум",
    type: "apartment",
    description:
      "Эксклюзивная квартира в премиальном комплексе ACT Building Central Park. Современная архитектура, высокие потолки, панорамное остекление. Расположение в самом центре города.",
    features: [
      "Премиум-класс",
      "Панорамное остекление",
      "Высокие потолки",
      "Консьерж-сервис",
      "Подземная парковка",
      "Спа-центр",
      "Ресторан",
    ],
    amenities: {
      heating: "Автономное отопление",
      parking: "Подземная парковка",
      elevator: "4 скоростных лифта",
      security: "24/7 охрана и консьерж",
      playground: "Детская площадка на крыше",
      gym: "Спа-центр и фитнес",
    },
  },
]

export default function PropertyPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id)

  if (!property) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <PropertyDetails property={property} />
      <Footer />
    </main>
  )
}

export async function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }))
}
