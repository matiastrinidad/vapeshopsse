import { Suspense } from "react";
import ProductsPageContent from "@/components/ProductsPageContent";
import { fetchProducts } from "@/app/actions/products";

export default async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-neutral-700">
              Cargando productos...
            </h2>
          </div>
        </div>
      </div>
    }>
      <ProductsPageContent products={products} />
    </Suspense>
  );
}