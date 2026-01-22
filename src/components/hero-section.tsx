import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative w-full h-[600px] flex items-center overflow-hidden bg-slate-900">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2000"
                    alt="Precision Engineering"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
            </div>

            <div className="container relative z-10">
                <div className="max-w-2xl space-y-6">
                    <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary-foreground backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                        Distribuidores Oficiales en México
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                        Precisión Japonesa al Servicio de la <span className="text-primary-foreground underline decoration-secondary">Industria Mexicana</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300">
                        Equipos de medición de alta tecnología para garantizar la calidad y exactitud en sus procesos de manufactura.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button size="lg" className="text-base font-semibold group" asChild>
                            <Link href="/productos">
                                Explorar Catálogo
                                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="text-base font-semibold bg-transparent text-white border-white hover:bg-white hover:text-slate-900" asChild>
                            <Link href="/contacto">Solicitar Asesoría</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function WhyChooseUs() {
    const features = [
        {
            title: "Calidad Japonesa",
            description: "Equipos fabricados bajo los más estrictos estándares de precisión nipones.",
            icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
        },
        {
            title: "Soporte Técnico",
            description: "Personal altamente capacitado para asesoría, instalación y capacitación.",
            icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
        },
        {
            title: "Disponibilidad Inmediata",
            description: "Contamos con stock local en México para entrega rápida de equipos críticos.",
            icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
        },
        {
            title: "Certificación",
            description: "Todos nuestros equipos cumplen con normativas internacionales de metrología.",
            icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
        },
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">¿Por qué elegir Distribuidora Japón?</h2>
                    <p className="text-lg text-slate-600">
                        Más que un proveedor, somos su aliado estratégico en el control de calidad y metrología industrial.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
