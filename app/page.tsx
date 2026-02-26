import ProductGrid from "./components/productGrid";

export default function Home() {
  return (
    <main className="container mx-auto py-10">
      <section>
        <header className="mb-4 flex items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Palugada Online Store</h1>
            <p className="text-sm text-muted-foreground">
              Temukan produk pilihan dengan penawaran terbaik.
            </p>
          </div>
        </header>
      </section>
      <ProductGrid search={""} />
    </main>
  );
}
