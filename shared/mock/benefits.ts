export interface Benefit {
  id: string
  title: string
  description: string
  icon: string
  metric?: string
}

export const benefits: Benefit[] = [
  {
    id: "1",
    title: "Optimiza Operaciones",
    description:
      "Automatiza tareas repetitivas y optimiza flujos de trabajo para ahorrar tiempo y reducir errores en toda tu organización.",
    icon: "workflow",
    metric: "40% más rápido",
  },
  {
    id: "2",
    title: "Analítica en Tiempo Real",
    description:
      "Obtén información instantánea sobre el rendimiento de tu negocio con dashboards completos e informes detallados.",
    icon: "analytics",
    metric: "10x insights",
  },
  {
    id: "3",
    title: "Colaboración en Equipo",
    description: "Conecta a tu equipo con potentes herramientas de colaboración que mantienen a todos alineados y productivos.",
    icon: "team",
    metric: "60% más productivo",
  },
  {
    id: "4",
    title: "Infraestructura Escalable",
    description: "Diseñado para crecer con tu negocio, desde startups hasta empresas grandes, con seguridad de nivel empresarial.",
    icon: "scale",
    metric: "99% escalable",
  },
  {
    id: "5",
    title: "Automatización Inteligente",
    description: "Automatización impulsada por IA que aprende de los patrones de tu negocio y optimiza los procesos automáticamente.",
    icon: "automation",
    metric: "3x +eficiente",
  },
  {
    id: "6",
    title: "Ecosistema Integrado",
    description: "Conecta todas tus herramientas y servicios favoritos en una única plataforma unificada para operaciones fluidas.",
    icon: "integration",
    metric: "200+ integraciones",
  },
]

