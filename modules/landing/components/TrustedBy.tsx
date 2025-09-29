"use client"

import { motion } from "framer-motion"

const clientes = [
  { name: "Residencial Las Palmas", logo: "RP" },
  { name: "Grupo TerraNova", logo: "GT" },
  { name: "Condominio SolAzul", logo: "SA" },
  { name: "Viviendas del Sur", logo: "VS" },
  { name: "EcoCasa Urbana", logo: "EU" },
  { name: "Edificios Horizonte", logo: "EH" },
]

export function TrustedBy() {
  return (
    <section className="py-12 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-8">
            Más de 100 proyectos entregados para clientes satisfechos
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
            {clientes.map((cliente, index) => (
              <motion.div
                key={cliente.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold text-sm">
                  {cliente.logo}
                </div>
                <span className="font-medium">{cliente.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
