"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { smoothScrollTo } from "@/shared/utils/smoothScroll"

const proyectos = [
  {
    id: "residencial",
    name: "Desarrollos Residenciales",
    description: "Diseños pensados para la comodidad y el bienestar. Viviendas modernas, sustentables y adaptadas a cada necesidad.",
    image: "/desarrollo-residencial.jpg",
  },
  {
    id: "comercial",
    name: "Obras Comerciales",
    description: "Locales, oficinas y espacios corporativos que combinan funcionalidad, estética y eficiencia constructiva.",
    image: "/comercial.jpg",
  },
  {
    id: "urbanismo",
    name: "Urbanismo y Espacios Públicos",
    description: "Planeamiento y ejecución de espacios urbanos que mejoran la calidad de vida y promueven la integración social.",
    image: "/public.jpg",
  },
]

export function Demo() {
  const [proyectoActivo, setProyectoActivo] = useState(0)

  const handleRedirect = () => {
    smoothScrollTo('contacto');
  };

  return (
    <section id="proyectos" className="py-20 sm:py-32 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Conocé nuestros <span className="text-primary">proyectos destacados</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty mb-8">
            Cada obra refleja nuestro compromiso con la calidad, el diseño y la innovación en cada etapa del proceso constructivo.
          </p>

        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {proyectos.map((proyecto, index) => (
              <button
                key={proyecto.id}
                onClick={() => setProyectoActivo(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${proyectoActivo === index
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
              >
                {proyecto.name}
              </button>
            ))}
          </motion.div>

          {/* Contenido del Proyecto */}
          <motion.div
            key={proyectoActivo}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Texto */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  {proyectos[proyectoActivo].name}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {proyectos[proyectoActivo].description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Materiales de alta calidad</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Diseños personalizados</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Cumplimiento de plazos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-foreground">Asesoramiento integral</span>
                </div>
              </div>

              <Button onClick={handleRedirect} variant="outline" size="lg" className="mt-6 bg-transparent">
                Solicitar asesoría
              </Button>
            </div>

            {/* Imagen */}
            <div className="relative">
              <Card className="overflow-hidden border-border/50 shadow-2xl">
                <CardContent className="p-0">
                  <motion.img
                    key={proyectoActivo}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={proyectos[proyectoActivo].image}
                    alt={proyectos[proyectoActivo].name}
                    className="w-full h-auto object-cover"
                  />
                </CardContent>
              </Card>

              {/* Elementos flotantes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -top-4 -right-4 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Obra en ejecución</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">100% personalizado</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
