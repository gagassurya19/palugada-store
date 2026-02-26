'use client';

import { useEffect, useState } from "react";
import { Product } from "../types/product";
import ProductCard from "./productCard";
import { Button } from "@/components/ui/button";
import { FetchProductsPagination } from "../services/productService";
import { Loader2 } from "lucide-react";

interface ProductGridProps {
  search: string;
}

export default function ProductGrid({ search }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [limit] = useState(18);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setSkip(0);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    const fetchProducts = async () => {
      try {
        const response = await FetchProductsPagination(search, skip, limit);
        if (response) {
          setProducts(response.products || []);
          setTotal(response.total ?? 0);
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Terjadi kesalahan tak terduga";
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, skip, limit]);

  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;
  const currentPage = total === 0 ? 1 : Math.floor(skip / limit) + 1;
  const startItem = total === 0 ? 0 : skip + 1;
  const endItem = skip + products.length;

  if (loading) {
    return (
      <p className="text-sm text-muted-foreground text-center flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" /> Memuat produk...
      </p>
    );
  }

  if (!loading && products.length === 0 && !error) {
    return (
      <p className="text-sm text-muted-foreground">
        Belum ada produk yang tersedia saat ini.
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-sm text-muted-foreground">
        Terjadi kesalahan: {error}
      </p>
    );
  }
  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground">
          Menampilkan {startItem}–{endItem} dari {total} produk ({totalPages} halaman)
        </span>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="xs"
            onClick={() => setSkip((prev) => Math.max(0, prev - limit))}
            disabled={skip === 0}
          >
            Sebelumnya
          </Button>
          <span className="text-xs text-muted-foreground">
            Halaman {currentPage} dari {totalPages}
          </span>
          <Button
            variant="outline"
            size="xs"
            onClick={() =>
              setSkip((prev) => {
                const nextSkip = prev + limit;
                if (nextSkip >= total) return prev;
                return nextSkip;
              })
            }
            disabled={skip + products.length >= total}
          >
            Selanjutnya
          </Button>
        </div>
      </div>
    </div>
  );
}

