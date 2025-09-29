"use client"
import { Button } from "@/components/ui/button"
import { Logo } from "./Logo"
import { smoothScrollTo } from "@/shared/utils/smoothScroll"

export function Navigation() {
  const handleNavClick = (sectionId: string) => {
    smoothScrollTo(sectionId)
  }

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo onClick={() => handleNavClick("hero")} />

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick("hero")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => handleNavClick("beneficios")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Beneficios
            </button>
            <button
              onClick={() => handleNavClick("proyectos")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Proyectos
            </button>
            <button
              onClick={() => handleNavClick("clientes")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Clientes
            </button>

            <button
              onClick={() => handleNavClick("contacto")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Contacto
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              size="sm"
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              onClick={() => handleNavClick("contacto")}
            >
              Solicitar Consulta
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
