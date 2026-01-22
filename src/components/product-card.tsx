import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Card className="flex flex-col h-full overflow-hidden group hover:border-primary/50 transition-colors">
            <div className="relative aspect-square overflow-hidden bg-slate-50">
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                />
                <Badge variant="secondary" className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-tight">
                    {product.category}
                </Badge>
            </div>
            <CardContent className="flex-1 p-5 space-y-2">
                <p className="text-xs font-mono text-muted-foreground">{product.model}</p>
                <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                    {product.name}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                    {product.shortDescription}
                </p>
            </CardContent>
            <CardFooter className="p-5 pt-0">
                <Button variant="outline" className="w-full group/btn" asChild>
                    <Link href={`/productos/${product.slug}`}>
                        Ver detalles
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
