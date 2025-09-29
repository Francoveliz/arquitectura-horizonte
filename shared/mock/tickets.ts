export interface Ticket {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
  features: string[]
  popular?: boolean
  soldOut?: boolean
}

export const tickets: Ticket[] = [
  {
    id: "general",
    name: "General",
    price: 299,
    originalPrice: 399,
    description: "Acceso completo a todas las charlas principales",
    features: [
      "Acceso a todas las keynotes",
      "Material digital del evento",
      "Certificado de participación",
      "Coffee breaks incluidos",
      "Networking básico",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 599,
    originalPrice: 799,
    description: "Todo lo de General + workshops exclusivos",
    features: [
      "Todo lo incluido en General",
      "Acceso a todos los workshops",
      "Sesiones de networking premium",
      "Almuerzo con speakers",
      "Grabaciones de las sesiones",
      "Kit de bienvenida premium",
    ],
    popular: true,
  },
  {
    id: "vip",
    name: "VIP",
    price: 1299,
    originalPrice: 1599,
    description: "La experiencia completa con acceso exclusivo",
    features: [
      "Todo lo incluido en Premium",
      "Cena exclusiva con speakers",
      "Sesión 1-on-1 con un speaker",
      "Acceso VIP lounge",
      "Parking premium incluido",
      "Asiento reservado en primera fila",
      "Acceso prioritario a todas las actividades",
    ],
  },
]
