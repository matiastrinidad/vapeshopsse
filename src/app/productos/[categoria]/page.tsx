import { fetchProductsByCategory } from "@/app/actions/products";
import ProductGrid from "@/components/ProductGrid";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;
  const products = await fetchProductsByCategory(categoria);

  const categories = [
    { id: "all", name: "Todos los Productos", icon: "🛍️" },
    { id: "rechargeable", name: "Recargables", icon: "🔋" },
    { id: "disposable", name: "Desechables", icon: "💨" },
    { id: "essence", name: "Esencias", icon: "🌸" },
    { id: "resistance", name: "Resistencias", icon: "⚙️" },
  ];

  const currentCategory = categories.find(c => c.id === categoria) || categories[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              {currentCategory.name}
            </span>
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Explora nuestra selección de {currentCategory.name.toLowerCase()}
          </p>
        </div>

        {/* Products Grid */}
        <ProductGrid products={products} />
      </div>
    </div>
  );
}