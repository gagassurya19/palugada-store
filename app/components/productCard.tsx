'use client';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "../types/product";
import { useRouter } from "next/navigation";

export default function ProductItem({ product }: { product: Product }) {
  const originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
  const router = useRouter();

  return (
    <Card
      className="overflow-hidden transition-all duration-300 hover:shadow-lg aspect-square max-w-[260px] mx-auto cursor-pointer group relative"
      onClick={() => router.push(`/product/${product.id}`)}>
      <div className="relative w-full flex items-center justify-center overflow-x-hidden">
        {product.discountPercentage > 0 && (
          <Badge className="absolute top-2 right-2 z-10 bg-red-500 hover:bg-red-600 text-white text-[10px] px-1.5 py-0.5 shadow-sm">
            -{Math.round(product.discountPercentage)}%
          </Badge>
        )}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="px-2.5 flex flex-col justify-between h-[45%]">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider bg-gray-100 px-1.5 py-0.5 rounded-sm truncate max-w-[60%]">
              {product.category}
            </span>
            <span className="text-[10px] font-semibold text-amber-500 whitespace-nowrap">
              ⭐ {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="line-clamp-1 text-sm font-bold leading-tight" title={product.title}>
            {product.title}
          </h3>

          <p className="line-clamp-1 text-[11px] text-muted-foreground mt-0.5 leading-snug">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold text-green-600">
              ${product.price}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-[10px] text-muted-foreground line-through">
                ${originalPrice}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">
            {product.stock > 0
              ? <span className="text-green-600">● In stock</span>
              : <span className="text-red-500">● Sold out</span>}
          </span>
        </div>
      </div>
    </Card>
  );
}