"use client";

import { useState } from "react";
import {
  Snowflake,
  Refrigerator,
  WashingMachine,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Wrench,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ──────────────── data ──────────────── */

const services = [
  {
    icon: Snowflake,
    title: "Aires Acondicionados",
    description:
      "Instalación, mantenimiento y reparación de todo tipo de aires acondicionados: split, portátiles, centrales y de ventana. Trabajamos con todas las marcas y garantizamos un servicio profesional y eficiente.",
    image: "/images/service-ac.png",
    features: [
      "Instalación de splits y centros",
      "Carga de gas y revisión general",
      "Limpieza de filtros y unidades",
      "Reparación de placas y compresores",
    ],
  },
  {
    icon: Refrigerator,
    title: "Heladeras",
    description:
      "Servicio técnico especializado en heladeras y freezers. Diagnosticamos y reparamos fallas de enfriamiento, problemas eléctricos, fugas de gas y más. También realizamos mantenimiento preventivo para extender la vida útil de tu equipo.",
    image: "/images/service-heladera.png",
    features: [
      "Reparación de fugas de gas",
      "Cambio de termostatos y compresores",
      "Mantenimiento preventivo",
      "Diagnóstico de fallas eléctricas",
    ],
  },
  {
    icon: WashingMachine,
    title: "Lavarropas",
    description:
      "Reparamos todo tipo de lavarropas: automáticos, semiautomáticos y de carga frontal. Desde problemas de desagote hasta fallas en el motor, ofrecemos soluciones rápidas y confiables para que tu lavarropas funcione como nuevo.",
    image: "/images/service-lavarropas.png",
    features: [
      "Reparación de motores y bombas",
      "Cambio de correas y rodamientos",
      "Solución de problemas de desagote",
      "Mantenimiento general",
    ],
  },
];

const trustItems = [
  {
    icon: Award,
    title: "Matriculados habilitados",
    description:
      "Somos técnicos matriculados e inscriptos, lo que garantiza un trabajo profesional, seguro y respaldado por la normativa vigente. Tu tranquilidad es lo primero.",
  },
  {
    icon: CheckCircle2,
    title: "Presupuesto sin cargo",
    description:
      "Te damos un presupuesto sin costo y sin compromiso. Podés consultarnos por WhatsApp o email y te respondemos a la brevedad sin ningún cargo.",
  },
  {
    icon: Shield,
    title: "Garantía en todos nuestros trabajos",
    description:
      "Respaldamos cada servicio con garantía para tu tranquilidad. Si algo no funciona como esperás, volvemos sin costo adicional.",
  },
  {
    icon: Clock,
    title: "Respuesta rápida",
    description:
      "Entendemos que un electrodoméstico roto es una urgencia. Por eso ofrecemos turnos rápidos y respondemos a tu consulta en el día.",
  },
  {
    icon: Wrench,
    title: "Más de 15 años de experiencia",
    description:
      "Con más de una década de trabajo, conocemos cada marca y modelo. La experiencia nos permite diagnosticar y resolver cualquier problema.",
  },
];

const faqs = [
  {
    q: "¿Son técnicos matriculados?",
    a: "Sí, somos técnicos matriculados e inscriptos. Esto significa que nuestro trabajo está respaldado por la normativa vigente y cumple con todos los requisitos profesionales. Trabajás con gente habilitada y confiable.",
  },
  {
    q: "¿Qué marcas de aires acondicionados trabajan?",
    a: "Trabajamos con todas las marcas del mercado: Samsung, LG, Carrier, Midea, Philco, Surref, Alliance y más. Tenemos experiencia en modelos split, de ventana, portátiles y sistemas centrales.",
  },
  {
    q: "¿Cuánto tarda una instalación de aire acondicionado?",
    a: "Una instalación estándar de split se realiza en aproximadamente 2 a 3 horas. Los tiempos pueden variar según la complejidad de la instalación y las condiciones del lugar.",
  },
  {
    q: "¿Ofrecen presupuesto sin cargo?",
    a: "Sí, realizamos presupuestos sin compromiso. Podés contactarnos por teléfono o WhatsApp y te daremos un estimado según el problema que tengas. En muchos casos podemos darte una orientación inmediata.",
  },
  {
    q: "¿Qué zonas atienden?",
    a: "Atendemos La Carlota y toda la zona: Santa Eufemia, Chazón, Ucacha, Etruria, Los Cisnes, Alejandro Roca, Reducción, Las Acequias, Huanchillas y demás localidades de la zona. Si estás en otro pueblo, consultanos, seguramente llegamos.",
  },
  {
    q: "¿Tienen garantía en las reparaciones?",
    a: "Sí, todas nuestras reparaciones cuentan con garantía. El período depende del tipo de trabajo realizado, pero siempre respaldamos nuestro trabajo para tu tranquilidad.",
  },
];

/* ──────────────── components ──────────────── */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Snowflake className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Varela<span className="text-primary">Refrigeración</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#inicio"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Inicio
          </a>
          <a
            href="#servicios"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Servicios
          </a>
          <a
            href="#nosotros"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Nosotros
          </a>
          <a
            href="#preguntas"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Preguntas
          </a>
          <a
            href="#contacto"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Contacto
          </a>
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Button asChild className="hidden sm:inline-flex">
            <a href="tel:+5493584409050">
              <Phone className="mr-2 h-4 w-4" />
              Llamar ahora
            </a>
          </Button>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="border-t bg-background px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-3 pt-3">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Inicio
            </a>
            <a
              href="#servicios"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Servicios
            </a>
            <a
              href="#nosotros"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Nosotros
            </a>
            <a
              href="#preguntas"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Preguntas
            </a>
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Contacto
            </a>
            <Button asChild className="mt-2 sm:hidden">
              <a href="tel:+5493584409050">
                <Phone className="mr-2 h-4 w-4" />
                Llamar ahora
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

function ContactBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-2.5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Presupuesto <strong>sin cargo</strong> y sin compromiso</span>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <a
            href="https://wa.me/5493584409050"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-medium underline-offset-2 hover:underline"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href="mailto:varela.refrigeracion13@gmail.com"
            className="flex items-center gap-1.5 font-medium underline-offset-2 hover:underline"
          >
            <Mail className="h-4 w-4" />
            varela.refrigeracion13@gmail.com
          </a>
          <a href="tel:+5493584409050" className="flex items-center gap-1.5 font-medium underline-offset-2 hover:underline">
            <Phone className="h-4 w-4" />
            3584-409050
          </a>
        </div>
      </div>
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5493584409050?text=Hola%2C%20quiero%20solicitar%20un%20presupuesto"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl"
      aria-label="Contactar por WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.744 3.054 9.378L1.056 31.2l6.076-1.95A15.9 15.9 0 0016.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.302 22.602c-.39 1.1-1.932 2.014-3.168 2.28-.844.18-1.946.324-5.66-1.216-4.748-1.97-7.804-6.78-8.038-7.094-.226-.314-1.886-2.512-1.886-4.79s1.194-3.398 1.618-3.864c.39-.43.85-.538 1.134-.538.282 0 .566.002.812.016.262.012.614-.1.96.732.356.854 1.21 2.95 1.316 3.164.108.214.18.466.036.748-.136.282-.204.458-.408.706-.214.248-.448.554-.638.744-.214.214-.436.446-.188.876.248.43 1.104 1.82 2.37 2.948 1.63 1.452 3.004 1.902 3.432 2.116.428.214.676.18.924-.108.248-.288 1.064-1.24 1.348-1.666.282-.428.566-.356.952-.214.39.142 2.478 1.168 2.902 1.382.428.214.712.322.818.498.108.178.108 1.022-.282 2.12z" />
      </svg>
    </a>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:py-24 lg:px-8 lg:py-32">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Award className="h-4 w-4" />
            Técnicos matriculados — Servicio profesional y confiable
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Instalación y{" "}
            <span className="text-primary">Reparación</span>{" "}
            de Electrodomésticos
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Aires acondicionados, heladeras y lavarropas. Somos técnicos matriculados
            con más de 15 años de experiencia, brindando soluciones rápidas, honestas y con garantía.
            Atendemos La Carlota y la zona sur de Córdoba.
          </p>

          {/* Presupuesto sin cargo + matriculados highlight */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-primary/30 bg-primary/5 px-4 py-2.5 text-base font-semibold text-primary">
              <Award className="h-5 w-5 shrink-0" />
              Matriculados habilitados
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-primary/30 bg-primary/5 px-4 py-2.5 text-base font-semibold text-primary">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              Presupuesto sin cargo
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button size="lg" asChild>
              <a
                href="https://wa.me/5493584409050?text=Hola%2C%20quiero%20solicitar%20un%20presupuesto"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Pedir presupuesto por WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:varela.refrigeracion13@gmail.com">
                <Mail className="mr-2 h-5 w-5" />
                Enviar email
              </a>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { value: "15+", label: "Años de experiencia" },
              { value: "Matr.", label: "Matriculados habilitados" },
              { value: "$0", label: "Presupuesto sin cargo" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="flex-1">
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-primary/20 to-accent/20 blur-2xl" />
            <img
              src="/images/hero-ac.png"
              alt="Técnico profesional instalando aire acondicionado"
              className="relative rounded-2xl shadow-2xl"
              width={600}
              height={343}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Nuestros <span className="text-primary">Servicios</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ofrecemos soluciones completas para tus electrodomésticos. Desde la
            instalación hasta la reparación, estamos con vos en cada paso.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.title}
                className="group overflow-hidden border-0 shadow-md transition-shadow hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                    Presupuesto sin cargo
                  </div>
                  <Button variant="ghost" className="mt-1 -ml-2" asChild>
                    <a href="#contacto">
                      Solicitar servicio
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-10 text-primary-foreground">
              <Snowflake className="absolute right-6 top-6 h-24 w-24 opacity-10" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold">15+</h3>
                <p className="mt-1 text-lg opacity-90">Años de experiencia</p>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-sm opacity-80">
                      Trabajos realizados
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Matr.</div>
                    <div className="text-sm opacity-80">Habilitados</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Todas</div>
                    <div className="text-sm opacity-80">Las marcas</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Garantía</div>
                    <div className="text-sm opacity-80">En cada trabajo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Sobre <span className="text-primary">Nosotros</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Somos un emprendimiento familiar de técnicos matriculados con más
              de 15 años de trayectoria en la instalación y reparación de
              electrodomésticos. Lo que empezó como un oficio transmitido de
              padre a hijo hoy es un servicio reconocido por su calidad,
              honestidad y compromiso con cada cliente.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Nuestra matrícula profesional respalda cada trabajo que realizamos,
              garantizando que cumplimos con la normativa vigente y los estándares
              de seguridad. Esto nos diferencia y te da la tranquilidad de estar
              en manos de profesionales habilitados.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Atendemos La Carlota y toda la zona: Santa Eufemia, Chazón, Ucacha,
              Etruria, Los Cisnes, Alejandro Roca, Reducción, Las Acequias,
              Huanchillas y demás pueblos de la zona. Ya sea que necesites
              instalar un aire acondicionado nuevo, reparar tu heladera o darle
              servicio a tu lavarropas, estamos listos para ayudarte.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild>
                <a href="#contacto">
                  Contactanos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#servicios">Ver servicios</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Por qué <span className="text-primary">elegirnos</span>?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nos diferenciamos por nuestra forma de trabajar: honestidad,
            rapidez y resultados garantizados.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="preguntas" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Preguntas <span className="text-primary">Frecuentes</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Respondemos las dudas más comunes para que tengas toda la
            información que necesitás.
          </p>
        </div>

        <div className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contacto" className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-primary">Contactanos</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            ¿Tenés un electrodoméstico que necesita reparación o querés
            instalar uno nuevo? Escribinos y te respondemos a la brevedad.
          </p>
        </div>

        {/* Presupuesto sin cargo banner */}
        <div className="mt-10 flex items-center justify-center gap-3 rounded-xl border-2 border-primary/20 bg-primary/5 px-6 py-4 text-center">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-primary" />
          <span className="text-lg font-semibold text-primary">
            Presupuesto sin cargo y sin compromiso — ¡Consultanos ahora!
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* Contact info */}
          <div className="space-y-5">
            {/* WhatsApp - destacado */}
            <a
              href="https://wa.me/5493584409050?text=Hola%2C%20quiero%20solicitar%20un%20presupuesto"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-xl border-2 border-[#25D366]/30 bg-[#25D366]/5 p-4 transition-colors hover:border-[#25D366]/50 hover:bg-[#25D366]/10"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/20">
                <MessageCircle className="h-6 w-6 text-[#25D366]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#25D366]">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">
                  Escribinos al instante, respondemos rápido. ¡Presupuesto sin cargo!
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-lg font-semibold text-[#25D366] group-hover:underline">
                  3584-409050
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>

            {/* Email - destacado */}
            <a
              href="mailto:varela.refrigeracion13@gmail.com"
              className="group flex items-start gap-4 rounded-xl border-2 border-primary/20 bg-primary/5 p-4 transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-muted-foreground">
                  Para consultas detalladas o presupuestos formales sin compromiso.
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-lg font-semibold text-primary group-hover:underline">
                  varela.refrigeracion13@gmail.com
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>

            {/* Dirección */}
            <a
              href="https://www.google.com/maps/search/9+de+Julio+853,+La+Carlota,+Cordoba,+Argentina"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-xl border-2 border-primary/20 bg-primary/5 p-4 transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Dirección</h3>
                <p className="text-sm text-muted-foreground">
                  9 de Julio 853, La Carlota, Córdoba
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:underline">
                  Ver en Google Maps — Cómo llegar
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>

            {/* Teléfono */}
            <div className="flex items-start gap-4 rounded-xl bg-muted/50 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Teléfono</h3>
                <p className="text-sm text-muted-foreground">
                  Llamanos de lunes a sábado de 8 a 20 hs
                </p>
                <a
                  href="tel:+5493584409050"
                  className="mt-1 inline-block text-lg font-medium text-primary hover:underline"
                >
                  3584-409050
                </a>
              </div>
            </div>

            {/* Zona */}
            <div className="flex items-start gap-4 rounded-xl border-2 border-accent/20 bg-accent/5 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Zona de cobertura</h3>
                <p className="text-sm text-muted-foreground">
                  <strong>La Carlota</strong> y zona sur de Córdoba:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["La Carlota", "Santa Eufemia", "Chazón", "Ucacha", "Etruria", "Los Cisnes", "Alejandro Roca", "Reducción", "Las Acequias", "Huanchillas"].map((zona) => (
                    <span
                      key={zona}
                      className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
                    >
                      {zona}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  ¿Tu localidad no está? Consultanos, seguramente llegamos.
                </p>
              </div>
            </div>

            {/* Horarios */}
            <div className="flex items-start gap-4 rounded-xl bg-muted/50 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Horarios de atención</h3>
                <p className="text-sm text-muted-foreground">
                  Lunes a sábado: 8:00 - 20:00 hs
                </p>
                <p className="text-sm text-muted-foreground">
                  Urgencias: consultá disponibilidad
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Te responderemos a la brevedad. Gracias por contactarnos.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium"
                      >
                        Nombre
                      </label>
                      <Input
                        id="name"
                        placeholder="Tu nombre"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium"
                      >
                        Teléfono
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Tu teléfono"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Tu email (opcional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="service"
                      className="text-sm font-medium"
                    >
                      Servicio requerido
                    </label>
                    <select
                      id="service"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      required
                    >
                      <option value="">Seleccioná un servicio</option>
                      <option value="ac-instalacion">
                        Aire acondicionado - Instalación
                      </option>
                      <option value="ac-reparacion">
                        Aire acondicionado - Reparación
                      </option>
                      <option value="ac-mantenimiento">
                        Aire acondicionado - Mantenimiento
                      </option>
                      <option value="heladera">Heladera - Reparación</option>
                      <option value="lavarropas">
                        Lavarropas - Reparación
                      </option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium"
                    >
                      Mensaje
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Contanos qué problema tenés o qué servicio necesitás..."
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Enviar mensaje
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-foreground text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Snowflake className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">
                Varela<span className="text-primary">Refrigeración</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-primary-foreground/70">
              Técnicos matriculados. Instalación y reparación de aires acondicionados,
              heladeras y lavarropas en La Carlota y zona sur de Córdoba.
              Más de 15 años de experiencia y compromiso con nuestros clientes.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold">Navegación</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="#inicio" className="hover:text-primary-foreground">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-primary-foreground">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-primary-foreground">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-primary-foreground">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold">Servicios</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="#servicios" className="hover:text-primary-foreground">
                  Aires acondicionados
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-primary-foreground">
                  Heladeras
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-primary-foreground">
                  Lavarropas
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold">Contacto</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a
                  href="https://wa.me/5493584409050"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:varela.refrigeracion13@gmail.com"
                  className="flex items-center gap-2 hover:text-primary-foreground"
                >
                  <Mail className="h-4 w-4" />
                  varela.refrigeracion13@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/9+de+Julio+853,+La+Carlota,+Cordoba,+Argentina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary-foreground"
                >
                  <MapPin className="h-4 w-4" />
                  9 de Julio 853, La Carlota
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                3584-409050
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Lun-Sáb: 8-20 hs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/10 pt-6 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} Varela Refrigeración. Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  );
}

/* ──────────────── page ──────────────── */

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <ContactBar />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Trust />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
