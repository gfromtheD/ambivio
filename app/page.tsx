import type { Metadata } from "next";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AmbivioMark } from "@/components/brand/ambivio-mark";
import { EditorialColumnShowcase } from "@/components/ui/editorial-column-showcase";
import { LandingFaq } from "@/components/landing/landing-faq";

export const metadata: Metadata = { title: "Ambivio · Un espacio. Distintos futuros.", description: "Un espacio de trabajo para preparar fotografías inmobiliarias, explorar estilos y organizar cada inmueble. Descubre Ambivio." };
const faqs = [
  ["¿Qué es el virtual staging?", "Es una forma de visualizar cómo podría amueblarse un espacio a partir de su fotografía. La imagen original sigue siendo la referencia: una propuesta visual no sustituye la realidad del inmueble."],
  ["¿Cómo se organiza el trabajo?", "Crea un inmueble, añade sus estancias y sube las fotografías. Desde cada estancia puedes configurar el estilo y consultar su historial de generaciones."],
  ["¿Dónde gestiono mis créditos?", "Dentro de tu cuenta, en Configuración. Allí puedes consultar el saldo y los paquetes disponibles antes de comprar."],
  ["¿Las imágenes de esta página son resultados de Ambivio?", "No. Son fotografías de inspiración para mostrar direcciones de interiorismo. La generación con un proveedor de IA real sigue en validación; estas imágenes no se presentan como resultados del servicio."],
];
export default function HomePage() {
 return <div className="landing bg-background text-foreground">
  <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:p-4">Saltar al contenido</a>
  <header className="landing-header landing-container flex flex-wrap items-center justify-between gap-5 py-6">
    <Link href="/" aria-label="Ambivio, inicio"><AmbivioMark /></Link>
    <Link href="/login" className="landing-button">Descubrir Ambivio <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </header>
  <main id="contenido">
    <StoneHouseScrollHero />
    <div id="inspiracion" className="landing-section pt-[var(--landing-section-gap)]">
      <div className="landing-container">
        <h2 id="editorial-title" className="landing-title landing-section-heading text-center -translate-y-[clamp(12px,1.5vw,24px)]">Del espacio a la propuesta.</h2>
      </div>
      <EditorialColumnShowcase />
    </div>
    <section className="landing-container landing-section"><div className="landing-questions"><h2 className="landing-title landing-section-heading text-center">Preguntas frecuentes.</h2><LandingFaq items={faqs} /></div></section>
    <section className="landing-closing">
      <div className="landing-container landing-closing-inner"><h2 className="landing-title">Empieza por un espacio.</h2><Link href="/register" className="landing-button landing-button-light">Crear mi cuenta <span aria-hidden="true">↗</span></Link></div>
    </section>
  </main>
  <footer className="landing-footer"><div className="landing-container landing-footer-inner"><Link href="/" aria-label="Ambivio, inicio"><AmbivioMark /></Link><nav aria-label="Enlaces de pie" className="flex flex-wrap gap-x-6 gap-y-3 text-sm"><a href="#inspiracion">Cómo funciona</a><Link href="/login">Iniciar sesión</Link></nav><p className="text-xs text-neutral-400">© {new Date().getFullYear()} Ambivio</p></div></footer>
 </div>;
}
