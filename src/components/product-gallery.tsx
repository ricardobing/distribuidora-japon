"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
    const [activeImage, setActiveImage] = useState(images[0]);

    return (
        <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-xl border bg-slate-50">
                <Image
                    src={activeImage}
                    alt="Product image"
                    fill
                    className="object-contain p-8"
                />
            </div>
            {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                    {images.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveImage(img)}
                            className={cn(
                                "relative aspect-square overflow-hidden rounded-md border-2 bg-slate-50",
                                activeImage === img ? "border-primary" : "border-transparent hover:border-slate-300"
                            )}
                        >
                            <Image src={img} alt="Thumbnail" fill className="object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
