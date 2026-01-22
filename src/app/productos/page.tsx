import { Suspense } from "react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { ProductFilter } from "@/components/product-filter";
import { SearchBar } from "@/components/search-bar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

export const metadata = {
    title: "Catálogo de Productos | Distribuidora Japón",
    description: "Explore nuestro catálogo completo de instrumentos de medición de alta precisión: micrómetros, calibradores, durómetros y más.",
};

export default function ProductsPage({
    searchParams,
}: {
    searchParams: { category?: string; q?: string };
}) {
    const selectedCategories = searchParams.category?.split(",") || [];
    const query = searchParams.q?.toLowerCase() || "";

    const filteredProducts = PRODUCTS.filter((product) => {
        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category.toLowerCase().replace(/ /g, "-")) ||
            // Also check against the slug version defined in data.ts if available
            CATEGORIES.some(cat => selectedCategories.includes(cat.slug) && cat.name === product.category);

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.model.toLowerCase().includes(query) ||
            product.shortDescription.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-slate-50 border-b">
                <div className="container py-8 space-y-4">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Productos</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Catálogo de Equipos</h1>
                        <SearchBar />
                    </div>
                </div>
            </div>

            <div className="container py-12">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Desktop */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <Suspense>
                            <ProductFilter />
                        </Suspense>
                    </aside>

                    {/* Mobile Filter Button */}
                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="w-full">
                                    <Filter className="mr-2 h-4 w-4" />
                                    Filtrar productos
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left">
                                <SheetHeader>
                                    <SheetTitle>Filtros</SheetTitle>
                                </SheetHeader>
                                <div className="mt-8">
                                    <Suspense>
                                        <ProductFilter />
                                    </Suspense>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground font-medium">
                            <span>Mostrando {filteredProducts.length} productos</span>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center space-y-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                                    <Filter className="h-8 w-8 text-slate-400" />
                                </div>
                                <h3 className="text-xl font-bold">No se encontraron equipos</h3>
                                <p className="text-muted-foreground">Pruebe ajustando sus filtros o términos de búsqueda.</p>
                                <Button variant="link" asChild>
                                    <BreadcrumbLink href="/productos">Ver todos los productos</BreadcrumbLink>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
