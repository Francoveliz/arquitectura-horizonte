export interface AgendaItem {
  id: string
  day: number
  time: string
  title: string
  description: string
  speaker?: string
  type: "keynote" | "workshop" | "panel" | "networking"
}

export const agenda: AgendaItem[] = [
  // Día 1: Innovación
  {
    id: "1",
    day: 1,
    time: "09:00",
    title: "Registro y Bienvenida",
    description: "Acreditación de asistentes y networking inicial",
    type: "networking",
  },
  {
    id: "2",
    day: 1,
    time: "10:00",
    title: "El Futuro de la IA en los Negocios",
    description: "Keynote sobre las tendencias emergentes en inteligencia artificial",
    speaker: "Ana García",
    type: "keynote",
  },
  {
    id: "3",
    day: 1,
    time: "11:30",
    title: "Workshop: Implementación de IA",
    description: "Taller práctico sobre cómo integrar IA en procesos empresariales",
    speaker: "Ana García",
    type: "workshop",
  },
  {
    id: "4",
    day: 1,
    time: "14:00",
    title: "Panel: Innovación Disruptiva",
    description: "Mesa redonda con líderes de la industria tech",
    type: "panel",
  },
  {
    id: "5",
    day: 1,
    time: "16:00",
    title: "Networking Coffee Break",
    description: "Espacio para conectar con otros asistentes",
    type: "networking",
  },

  // Día 2: Marketing Digital
  {
    id: "6",
    day: 2,
    time: "09:30",
    title: "Marketing en la Era Digital",
    description: "Estrategias avanzadas de marketing digital para 2025",
    speaker: "Carlos Mendoza",
    type: "keynote",
  },
  {
    id: "7",
    day: 2,
    time: "11:00",
    title: "Workshop: Growth Hacking",
    description: "Técnicas prácticas para acelerar el crecimiento",
    speaker: "Roberto Silva",
    type: "workshop",
  },
  {
    id: "8",
    day: 2,
    time: "14:00",
    title: "Panel: Futuro del E-commerce",
    description: "Tendencias y oportunidades en comercio electrónico",
    type: "panel",
  },
  {
    id: "9",
    day: 2,
    time: "16:30",
    title: "Networking Lunch",
    description: "Almuerzo de networking con speakers",
    type: "networking",
  },

  // Día 3: Startups e Inversión
  {
    id: "10",
    day: 3,
    time: "09:00",
    title: "De Idea a Unicornio",
    description: "El journey completo del emprendimiento exitoso",
    speaker: "María Rodriguez",
    type: "keynote",
  },
  {
    id: "11",
    day: 3,
    time: "10:30",
    title: "Workshop: Pitch Perfect",
    description: "Cómo crear el pitch perfecto para inversores",
    speaker: "María Rodriguez",
    type: "workshop",
  },
  {
    id: "12",
    day: 3,
    time: "14:00",
    title: "Panel: Inversión y Funding",
    description: "Qué buscan los inversores en 2025",
    speaker: "David Chen",
    type: "panel",
  },
  {
    id: "13",
    day: 3,
    time: "17:00",
    title: "Cena Exclusiva VIP",
    description: "Cena de networking con speakers y asistentes VIP",
    type: "networking",
  },
]
