export interface PricingPlan {
  id: string
  name: string
  price: number
  period: string
  description: string
  features: string[]
  popular?: boolean
  cta: string
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "basico",
    name: "Básico",
    price: 0,
    period: "mes*",
    description: "Ideal para pequeños proyectos o consultoría inicial de diseño.",
    features: [
      "Consulta preliminar gratuita",
      "Diseño conceptual básico",
      "Planos en 2D",
      "Asesoría en materiales",
      "Revisión limitada de planos",
    ],
    cta: "Solicitar Consulta",
  },
  {
    id: "completo",
    name: "Completo",
    price: 1500,
    period: "mes*",
    description: "Servicio integral para proyectos residenciales y comerciales pequeños a medianos.",
    features: [
      "Diseño arquitectónico completo",
      "Planos en 2D y 3D",
      "Supervisión de obra parcial",
      "Gestión de permisos y licencias",
      "Coordinación con contratistas",
      "Soporte técnico durante la construcción",
    ],
    popular: true,
    cta: "Cotizar Proyecto",
  },
  {
    id: "premium",
    name: "Premium",
    price: 3500,
    period: "mes*",
    description: "Solución completa para grandes proyectos, con dirección técnica y control de calidad.",
    features: [
      "Diseño arquitectónico y estructural completo",
      "Modelado BIM y renders avanzados",
      "Supervisión y control total de obra",
      "Gestión integral de permisos y normativas",
      "Coordinación total con proveedores y contratistas",
      "Garantía de calidad y soporte post-construcción",
      "Planificación detallada de presupuesto y tiempos",
    ],
    cta: "Agendar Reunión",
  },
]
