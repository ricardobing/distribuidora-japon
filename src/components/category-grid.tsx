import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/products";
import { Card, CardContent } from "@/components/ui/card";

export function CategoryGrid() {
    return (
        <section className="py-20">
            <div className="container">
                <div className="flex justify-between items-end mb-10">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight">Categorías Principales</h2>
                        <p className="text-muted-foreground">Encuentre el equipo exacto para sus necesidades de medición.</p>
                    </div>
                    <Link href="/productos" className="text-primary font-semibold hover:underline hidden md:block">
                        Ver todas las categorías →
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {CATEGORIES.map((category) => (
                        <Link key={category.slug} href={`/productos?category=${category.slug}`}>
                            <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all h-full">
                                <CardContent className="p-0 relative aspect-[4/3]">
                                    <Image
                                        src={`${category.image}?auto=format&fit=crop&q=80&w=600`}
                                        alt={category.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex items-end p-6">
                                        <h3 className="text-xl font-bold text-white group-hover:text-secondary transition-colors">
                                            {category.name}
                                        </h3>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
                <div className="mt-8 text-center md:hidden">
                    <Link href="/productos" className="text-primary font-semibold hover:underline">
                        Ver todas las categorías →
                    </Link>
                </div>
            </div>
        </section>
    );
}
