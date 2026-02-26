'use server'
import { FetchProductById } from "@/app/services/productService";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductImages from "@/app/components/productImages";
import { ArrowLeftIcon, PackageIcon, ShieldIcon, StarIcon } from "lucide-react";

interface DetailProductPageProps {
  params: {
    idProduct: string;
  };
}

export default async function DetailProduct({ params }: DetailProductPageProps) {
  const { idProduct } = await params;
  const product = await FetchProductById(parseInt(idProduct, 10));
  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto max-w-6xl px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-gray-600 hover:text-gray-800 mb-6 font-bold">
        <ArrowLeftIcon className="w-4 h-4" /> Kembali ke Daftar Produk
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ProductImages images={product.images} thumbnail={product.thumbnail} title={product.title}/>

          <div className="flex flex-col">
            <div className="mb-4">
              <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                {product.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <p className="text-gray-500 mb-4">
              Brand:{" "}
              <span className="font-semibold text-gray-700">
                {product.brand}
              </span>
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-extrabold text-green-600">
                ${product.price}
              </span>
              <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded font-medium">
                -{product.discountPercentage}%
              </span>
            </div>

            <p className="text-gray-700 mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl mb-8 border">
              <div>
                <p className="text-sm text-gray-500">Stock Status</p>
                <p className={`font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                  {product.availabilityStatus} ({product.stock} available)
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Rating</p>
                <p className="font-semibold text-yellow-500"> ★ {product.rating} / 5</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">SKU</p>
                <p className="font-semibold text-gray-800">{product.sku}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Minimum Order</p>
                <p className="font-semibold text-gray-800">
                  {product.minimumOrderQuantity} pcs
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Weight</p>
                <p className="font-semibold text-gray-800">{product.weight}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Dimensions (W x H x D)</p>
                <p className="font-semibold text-gray-800 text-sm mt-0.5">
                  {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t pt-6">
              <div className="flex items-start gap-3">
                <span className="text-xl"><PackageIcon className="w-6 h-6 text-gray-500 inline-block" /></span>
                <div>
                  <p className="font-medium text-gray-900">Shipping</p>
                  <p className="text-sm text-gray-600">
                    {product.shippingInformation}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl"><ShieldIcon className="w-6 h-6 text-gray-500 inline-block" /></span>
                <div>
                  <p className="font-medium text-gray-900">Warranty & Returns</p>
                  <p className="text-sm text-gray-600">
                    {product.warrantyInformation} • {product.returnPolicy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          {product.reviews && product.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((review, index) => (
                <div key={index} className="bg-gray-50 p-5 rounded-xl border">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {review.reviewerName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(review.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-yellow-500 font-medium">
                      {"★".repeat(Math.round(review.rating))}
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              Belum ada review untuk produk ini.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}