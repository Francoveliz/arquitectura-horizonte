export interface Speaker {
  id: string
  name: string
  title: string
  company: string
  bio: string
  image: string
  featured: boolean
}

export const speakers: Speaker[] = [
  {
    id: "1",
    name: "Ana García",
    title: "CEO & Founder",
    company: "TechVision AI",
    bio: "Pionera en inteligencia artificial aplicada a negocios. Ha liderado la transformación digital de más de 200 empresas.",
    image: "/professional-woman-ceo.png",
    featured: true,
  },
  {
    id: "2",
    name: "Carlos Mendoza",
    title: "Chief Marketing Officer",
    company: "Global Brands Inc",
    bio: "Experto en marketing digital con 15 años de experiencia. Ha desarrollado estrategias para marcas Fortune 500.",
    image: "/professional-man-operations-director.jpg",
    featured: true,
  },
  {
    id: "3",
    name: "María Rodriguez",
    title: "Startup Founder",
    company: "InnovateLab",
    bio: "Fundadora de 3 startups exitosas. Mentora de emprendedores y especialista en captación de inversión.",
    image: "/professional-woman-founder.png",
    featured: true,
  },
  {
    id: "4",
    name: "David Chen",
    title: "Venture Partner",
    company: "Future Capital",
    bio: "Inversor con más de $50M invertidos en startups tecnológicas. Especialista en evaluación de modelos de negocio.",
    image: "/placeholder-user.jpg",
    featured: false,
  },
  {
    id: "5",
    name: "Laura Sánchez",
    title: "Head of Innovation",
    company: "Digital Corp",
    bio: "Líder en transformación digital e innovación corporativa. Ha implementado soluciones tech en empresas tradicionales.",
    image: "/placeholder-user.jpg",
    featured: false,
  },
  {
    id: "6",
    name: "Roberto Silva",
    title: "Growth Hacker",
    company: "ScaleUp Studio",
    bio: "Especialista en crecimiento acelerado de startups. Ha ayudado a más de 100 empresas a escalar sus operaciones.",
    image: "/placeholder-user.jpg",
    featured: false,
  },
]
