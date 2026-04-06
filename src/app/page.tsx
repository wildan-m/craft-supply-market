import { prisma } from "@/lib/db";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

async function getProducts(categorySlug?: string) {
  return prisma.product.findMany({
    where: categorySlug
      ? { category: { slug: categorySlug } }
      : undefined,
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

async function getCategories() {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const [products, categories] = await Promise.all([
    getProducts(searchParams.category),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-12 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-800 p-8 text-white sm:p-12">
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          Quality Craft Supplies
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-brand-100">
          Discover premium yarn, fabric, beads, tools, and more. Everything you
          need to bring your creative projects to life.
        </p>
      </section>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Category Sidebar */}
        <aside className="w-full shrink-0 lg:w-56">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Categories
          </h2>
          <nav className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            <a
              href="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                !searchParams.category
                  ? "bg-brand-50 text-brand-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All Products
            </a>
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`/?category=${cat.slug}`}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  searchParams.category === cat.slug
                    ? "bg-brand-50 text-brand-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat.name}
                <span className="ml-1 text-xs text-gray-400">
                  ({cat._count.products})
                </span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              {products.length} product{products.length !== 1 ? "s" : ""}
            </p>
          </div>

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16">
              <svg
                className="h-12 w-12 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              <p className="mt-4 text-gray-500">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  imageUrl={product.imageUrl}
                  category={product.category.name}
                  stock={product.stock}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
