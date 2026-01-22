import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { FileText, Mail, MessageSquare, ArrowLeft } from "lucide-react";
import Link from "next/link";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface ProductPageProps {
    params: { slug: string };
}

export async function generateStaticParams() {
    return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) return { title: "Producto no encontrado" };

    return {
        title: `${product.name} | ${product.model}`,
        description: product.shortDescription,
        openGraph: {
            title: product.name,
            description: product.shortDescription,
            images: [{ url: product.images[0] }],
        },
    };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
    const product = PRODUCTS.find((p) => p.slug === params.slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = PRODUCTS.filter(
        (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 3);

    return (
        <div className="bg-white">
            <div className="container py-8">
                <Breadcrumb className="mb-8">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/productos">Productos</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{product.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Gallery */}
                    <div className="lg:col-span-7">
                        <ProductGallery images={product.images} />
                    </div>

                    {/* Info */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="space-y-4">
                            <Badge variant="outline" className="text-primary border-primary">
                                {product.category}
                            </Badge>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                                {product.name}
                            </h1>
                            <p className="text-xl font-mono text-muted-foreground">{product.model}</p>
                            <p className="text-lg text-slate-600 leading-relaxed font-semibold">
                                Rango Estimado: <span className="text-primary">{product.priceRange}</span>
                            </p>
                            <Separator />
                            <p className="text-slate-600 leading-relaxed">
                                {product.fullDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Button size="lg" className="w-full" asChild>
                                <Link href={`/contacto?product=${product.model}`}>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Solicitar Cotización
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="w-full" asChild>
                                <Link href="#">
                                    <FileText className="mr-2 h-4 w-4" />
                                    Ficha Técnica (PDF)
                                </Link>
                            </Button>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-xl space-y-4 border border-slate-100 mt-8">
                            <h3 className="font-bold flex items-center">
                                <MessageSquare className="mr-2 h-5 w-5 text-primary" />
                                ¿Necesita asesoría técnica?
                            </h3>
                            <p className="text-sm text-slate-600">
                                Nuestros ingenieros expertos pueden ayudarle a validar si este equipo es el adecuado para sus aplicaciones específicas.
                            </p>
                            <p className="text-sm font-bold text-primary">Tel: +52 (55) 1234-5678</p>
                        </div>
                    </div>
                </div>

                {/* Technical Specs */}
                <div className="mt-20">
                    <h2 className="text-2xl font-bold mb-8">Especificaciones Técnicas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="border rounded-xl overflow-hidden">
                            <Table>
                                <TableBody>
                                    {product.specs.map((spec, i) => (
                                        <TableRow key={i} className={i % 2 === 0 ? "bg-slate-50" : ""}>
                                            <TableCell className="font-bold text-slate-700 w-1/3">{spec.label}</TableCell>
                                            <TableCell className="text-slate-600">{spec.value}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-bold">Aplicaciones Comunes</h3>
                            <ul className="space-y-4">
                                {product.applications.map((app, i) => (
                                    <li key={i} className="flex items-start">
                                        <div className="mt-1.5 mr-3 h-2 w-2 rounded-full bg-primary shrink-0" />
                                        <span className="text-slate-600">{app}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-24">
                        <h2 className="text-2xl font-bold mb-8">Productos Relacionados</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-16 text-center">
                    <Button variant="ghost" asChild>
                        <Link href="/productos" className="inline-flex items-center">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Volver al catálogo completo
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
