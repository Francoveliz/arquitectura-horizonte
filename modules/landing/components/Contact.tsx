import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Send } from "lucide-react"


export default function Contact() {
  return (
    <div id="contacto" className="min-h-screen bg-background">

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Hablemos de tu <span className="text-primary">proyecto</span></h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto text-pretty">
            ¿Tenés una idea en mente? Completá el formulario o escribinos para comenzar a trabajar juntos.
          </p>
        </div>

        {/* Two Column Layout - Reversed */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <div className="space-y-8">
            {/* Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Estudio Central
                </CardTitle>
                <CardDescription>Estamos ubicados en el corazón de Palermo</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="font-medium">Estudio Línea Arquitectura</p>
                <p className="text-muted-foreground">Gorriti 4567, Palermo, CABA</p>
                <p className="text-muted-foreground">Buenos Aires, Argentina</p>
              </CardContent>
            </Card>

            {/* Phone & Email */}
            <Card>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">Teléfono</p>
                    <p className="text-muted-foreground">+54 11 2345-6789</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">proyectos@lineaestudio.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Horarios (opcional) */}
            <Card>
              <CardHeader>
                <CardTitle>Horarios de atención</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">Lunes a Viernes de 9:00 a 18:00</p>
                <p className="text-muted-foreground text-sm mt-1">Con cita previa</p>
              </CardContent>
            </Card>
          </div>

          {/* Right: Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Envíanos tu consulta
              </CardTitle>
              <CardDescription>Responderemos dentro de las próximas 24-48 hs hábiles</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-foreground mb-2">
                      Nombre *
                    </label>
                    <Input id="nombre" name="nombre" type="text" required placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="apellido" className="block text-sm font-medium text-foreground mb-2">
                      Apellido *
                    </label>
                    <Input id="apellido" name="apellido" type="text" required placeholder="Tu apellido" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input id="email" name="email" type="email" required placeholder="tu@email.com" />
                </div>

                <div>
                  <label htmlFor="asunto" className="block text-sm font-medium text-foreground mb-2">
                    Asunto *
                  </label>
                  <Input id="asunto" name="asunto" type="text" required placeholder="Presupuesto, proyecto, etc." />
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-foreground mb-2">
                    Mensaje *
                  </label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    placeholder="Contanos sobre tu idea o consulta..."
                    className="w-full min-h-[140px]"
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar mensaje
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

    </div>
  )
}
