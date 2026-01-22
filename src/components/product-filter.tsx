"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/products";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function ProductFilter() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const selectedCategories = searchParams.get("category")?.split(",") || [];

    const updateFilters = (newCategories: string[]) => {
        const params = new URLSearchParams(searchParams.toString());
        if (newCategories.length > 0) {
            params.set("category", newCategories.join(","));
        } else {
            params.delete("category");
        }
        router.push(`/productos?${params.toString()}`, { scroll: false });
    };

    const toggleCategory = (slug: string) => {
        const nextColors = selectedCategories.includes(slug)
            ? selectedCategories.filter((c) => c !== slug)
            : [...selectedCategories, slug];
        updateFilters(nextColors);
    };

    const clearFilters = () => {
        router.push("/productos");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">Filtros</h3>
                {selectedCategories.length > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="h-8 px-2 text-muted-foreground hover:text-primary"
                    >
                        Limpiar
                        <X className="ml-1 h-3 w-3" />
                    </Button>
                )}
            </div>

            <div className="space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Categorías</h4>
                <div className="space-y-3">
                    {CATEGORIES.map((category) => (
                        <div key={category.slug} className="flex items-center space-x-2">
                            <Checkbox
                                id={category.slug}
                                checked={selectedCategories.includes(category.slug)}
                                onCheckedChange={() => toggleCategory(category.slug)}
                            />
                            <Label
                                htmlFor={category.slug}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                                {category.name}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="text-xs text-slate-500 leading-relaxed">
                    ¿No encuentra lo que busca? Contáctenos para solicitar un catálogo especializado o una demostración técnica.
                </p>
            </div>
        </div>
    );
}
