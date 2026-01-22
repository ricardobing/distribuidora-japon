import Link from "next/link";
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-200">
            <div className="container py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white">
                            DISTRIBUIDORA<span className="text-secondary">JAPÓN</span>
                        </h3>
                        <p className="text-sm text-slate-400 max-w-xs">
                            Especialistas en equipos de medición de alta precisión. Representamos la excelencia técnica japonesa en México.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-secondary transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="hover:text-secondary transition-colors"><Linkedin size={20} /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Productos</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/productos?category=micrometros" className="hover:text-white transition-colors">Micrómetros</Link></li>
                            <li><Link href="/productos?category=calibradores" className="hover:text-white transition-colors">Calibradores</Link></li>
                            <li><Link href="/productos?category=cmm" className="hover:text-white transition-colors">Máquinas CMM</Link></li>
                            <li><Link href="/productos?category=durometros" className="hover:text-white transition-colors">Durómetros</Link></li>
                            <li><Link href="/productos" className="hover:text-white transition-colors underline">Ver todo el catálogo</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Empresa</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/acerca" className="hover:text-white transition-colors">Quiénes Somos</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition-colors">Servicios Técnicos</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition-colors">Capacitación</Link></li>
                            <li><Link href="/acerca" className="hover:text-white transition-colors">Hitos</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Contacto</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                                <span>Col. Industrial, Ciudad de México, CP 07800. México</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-secondary shrink-0" />
                                <span>+52 (55) 1234-5678</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-secondary shrink-0" />
                                <span>ventas@distribuidorajapon.mx</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Distribuidora Japón de México S.A. de C.V. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
