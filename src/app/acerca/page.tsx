import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, ShieldCheck, Award, Users, Globe } from "lucide-react";

export const metadata = {
    title: "Acerca de Nosotros | Distribuidora Japón",
    description: "Conozca nuestra historia, misión y los valores que nos convierten en el socio líder en metrología y equipos de medición en México.",
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center text-white">
                <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
                    alt="Corporativo"
                    fill
                    className="object-cover brightness-[0.3]"
                />
                <div className="container relative z-10 text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Nuestra Trayectoria</h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                        Impulsando la precisión industrial en México a través de la excelencia tecnológica japonesa.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-slate-900">Más de 25 años de experiencia</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Fundada con el objetivo de elevar los estándares de calidad en la manufactura mexicana, Distribuidora Japón ha crecido hasta convertirse en un referente nacional en metrología dimensional.
                            </p>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Nuestra alianza estratégica con los principales fabricantes japoneses nos permite no solo proveer herramientas, sino soluciones integrales que incluyen capacitación técnica y soporte de clase mundial.
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-4">
                                <div>
                                    <p className="text-4xl font-bold text-primary">500+</p>
                                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Clientes Activos</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-bold text-primary">2,000+</p>
                                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Equipos Instalados</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200"
                                alt="Medición Industrial"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-slate-50 text-slate-900">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <Card className="border-none shadow-xl">
                            <CardContent className="p-10 space-y-4">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Target className="text-primary h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-bold">Nuestra Misión</h3>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    Proveer a la industria mexicana de las herramientas de medición más precisas y confiables del mundo, apoyando a nuestros clientes en la mejora continua de su competitividad global.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-xl">
                            <CardContent className="p-10 space-y-4">
                                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <Eye className="text-primary h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-bold">Nuestra Visión</h3>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    Ser el socio tecnológico número uno en metrología en América del Norte, reconocido por nuestra integridad, conocimiento técnico y servicio excepcional.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold">Valores Fundamentales</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Integridad", desc: "Actuamos con honestidad y transparencia en cada trato.", icon: ShieldCheck },
                            { title: "Precisión", desc: "La exactitud es el corazón de lo que hacemos.", icon: Award },
                            { title: "Colaboración", desc: "Trabajamos como una extensión del equipo de nuestros clientes.", icon: Users },
                            { title: "Innovación", desc: "Buscamos siempre las últimas tecnologías japonesas.", icon: Globe },
                        ].map((v, i) => (
                            <div key={i} className="text-center space-y-4">
                                <div className="mx-auto h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center">
                                    <v.icon className="h-8 w-8 text-primary" />
                                </div>
                                <h4 className="text-xl font-bold">{v.title}</h4>
                                <p className="text-slate-600 text-sm">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
