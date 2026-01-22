import { HeroSection, WhyChooseUs } from "@/components/hero-section";
import { CategoryGrid } from "@/components/category-grid";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoryGrid />
      <WhyChooseUs />

      {/* Featured CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">¿Requiere una solución a la medida?</h2>
              <p className="text-blue-100 text-lg">
                Nuestros ingenieros expertos le ayudarán a seleccionar la mejor configuración para sus Laboratorios de Metrología o líneas de producción.
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <Button size="lg" variant="secondary" className="font-bold uppercase tracking-wider" asChild>
                <Link href="/contacto">Solicitar Cotización</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 border-t border-slate-100">
        <div className="container">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Tecnología de Vanguardia</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* These would be logos in a real project */}
            <span className="text-2xl font-black text-slate-800">MITUTOYO</span>
            <span className="text-2xl font-black text-slate-800">HEIDENHAIN</span>
            <span className="text-2xl font-black text-slate-800">RENISHAW</span>
            <span className="text-2xl font-black text-slate-800">SYLVAC</span>
          </div>
        </div>
      </section>
    </>
  );
}
