import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata = {
    title: "Contacto | Distribuidora Japón",
    description: "Póngase en contacto con nuestros ingenieros de ventas para asesoría técnica, cotizaciones y servicios de metrología en México.",
};

export default function ContactPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-slate-950 text-white py-16 md:py-24">
                <div className="container">
                    <div className="max-w-3xl space-y-4 text-center mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Estamos para Ayudarle</h1>
                        <p className="text-slate-400 text-lg md:text-xl">
                            Solicite una cotización o asesoría técnica especializada. Nuestro equipo le responderá en menos de 24 horas.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Contact Info */}
                    <div className="lg:col-span-5 space-y-12">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold">Información de Contacto</h2>
                            <div className="grid gap-8">
                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                        <MapPin className="text-primary h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Oficina Central</h3>
                                        <p className="text-slate-600">Av. Insurgentes Sur 1234, Col. Del Valle</p>
                                        <p className="text-slate-600">Ciudad de México, CP 03100</p>
                                        <a href="#" className="text-primary text-sm font-semibold flex items-center mt-2 hover:underline">
                                            Ver en Google Maps <ExternalLink className="ml-1 h-3 w-3" />
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                        <Phone className="text-primary h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Teléfonos</h3>
                                        <p className="text-slate-600">+52 (55) 1234-5678</p>
                                        <p className="text-slate-600">+52 (55) 8765-4321</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                        <Mail className="text-primary h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Correo Electrónico</h3>
                                        <p className="text-slate-600">ventas@distribuidorajapon.mx</p>
                                        <p className="text-slate-600">soporte@distribuidorajapon.mx</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg h-fit">
                                        <Clock className="text-primary h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Horario de Atención</h3>
                                        <p className="text-slate-600">Lunes a Viernes: 9:00 AM - 6:00 PM</p>
                                        <p className="text-slate-600">Sábados: 9:00 AM - 1:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Card className="bg-slate-50 border-none shadow-inner overflow-hidden">
                            <div className="h-64 relative">
                                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-500 font-medium">
                                    [Mapa Interactivo de Ciudad de México]
                                </div>
                                {/* En un proyecto real aqui iria un component Google Maps */}
                            </div>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white p-8 md:p-12 rounded-3xl border shadow-xl shadow-slate-200/50">
                            <h2 className="text-3xl font-bold mb-8">Envíenos un mensaje</h2>
                            <Suspense>
                                <ContactForm />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
