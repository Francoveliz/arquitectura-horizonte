export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Propietaria",
    company: "Residencial El Roble",
    content:
      "Arquitectura Horizonte hizo realidad la casa de nuestros sueños. El equipo fue profesional, atento y cumplió con cada detalle del proyecto. La calidad del trabajo fue impecable.",
    avatar: "/professional-woman-ceo.png",
    rating: 5,
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    role: "Encargado de obra",
    company: "Grupo San Martín",
    content:
      "Trabajar con Arquitectura Horizonte fue una experiencia excelente. Entregaron todo en tiempo y forma, con una coordinación impecable y un trato muy humano.",
    avatar: "/professional-man-operations-director.jpg",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Watson",
    role: "Inversora inmobiliaria",
    company: "Constructora Watson & Co",
    content:
      "Buscábamos una empresa confiable para desarrollar un proyecto multifamiliar, y Horizonte cumplió con creces. Desde el diseño hasta la entrega, todo fue de primer nivel.",
    avatar: "/professional-woman-founder.png",
    rating: 5,
  },
]
