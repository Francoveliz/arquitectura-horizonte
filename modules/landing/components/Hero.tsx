"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { smoothScrollTo } from "@/shared/utils/smoothScroll"

export function Hero() {
  const handleRedirect = () => {
    smoothScrollTo('contacto');
  };


  const handleRedirectProyectos = () => {
    smoothScrollTo('proyectos');
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-background py-20 sm:py-32">
      {/* Imagen de fondo */}
      <Image
        src="/background.jpg"
        alt="Arquitectura de fondo"
        fill
        priority
        className="object-cover object-center blur-xs"
      />
      {/* Capa oscura */}

      {/* Gradientes decorativos */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
          {/* Columna izquierda */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-accent/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/20"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Buenos Aires, Argentina
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance"
            >
              Diseñamos y construimos{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                espacios únicos
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto lg:mx-0 "
            >
              En <strong>Arquitectura Horizonte</strong> transformamos tus ideas en proyectos arquitectónicos modernos,
              sostenibles y funcionales. Desde planos hasta construcción llave en mano.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <Button
                onClick={handleRedirect}
                size="lg"
                className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              >
                Solicitar Presupuesto
              </Button>
              <Button
                onClick={handleRedirectProyectos}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-transparent border-primary/20 hover:bg-primary/5"
              >
                Ver Proyectos
              </Button>
            </motion.div>
          </motion.div>

          {/* Columna derecha */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <Card className="p-6 bg-card/98 backdrop-blur border-border/50 shadow-2xl ">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-card-foreground mb-2">Arquitectura Horizonte</h3>
                  <p className="text-muted-foreground">Más de una década construyendo confianza</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-lg text-center border border-primary/10"
                  >
                    <div className="text-3xl font-bold text-primary">120+</div>
                    <div className="text-sm text-muted-foreground">Proyectos finalizados</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    className="bg-gradient-to-br from-accent/10 to-accent/5 p-4 rounded-lg text-center border border-accent/10"
                  >
                    <div className="text-3xl font-bold text-accent">12</div>
                    <div className="text-sm text-muted-foreground">Años de experiencia</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-gradient-to-br from-green-500/10 to-green-500/5 p-4 rounded-lg text-center border border-green-500/10"
                  >
                    <div className="text-3xl font-bold text-green-600">98%</div>
                    <div className="text-sm text-muted-foreground">Clientes satisfechos</div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-4 rounded-lg text-center border border-blue-500/10"
                  >
                    <div className="text-3xl font-bold text-blue-600">+20</div>
                    <div className="text-sm text-muted-foreground">Premios & distinciones</div>
                  </motion.div>
                </div>

                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="font-semibold text-foreground">📍 Buenos Aires, Argentina</div>
                  <div className="text-sm text-muted-foreground mt-1">Atendemos en todo el país</div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
