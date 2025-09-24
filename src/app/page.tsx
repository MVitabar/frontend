// src/app/page.tsx
import PublicLayout from '@/components/layouts/PublicLayout';
import ProductGrid from '@/components/products/ProductGrid';
import { getProducts } from '@/services/product.service';


export default async function Home() {
  const products = await getProducts();

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-3xl font-bold mb-4">Productos Destacados</h1>
        <div className="pb-6">
          <ProductGrid products={products} />
        </div>
      </div>
    </PublicLayout>
  );
}