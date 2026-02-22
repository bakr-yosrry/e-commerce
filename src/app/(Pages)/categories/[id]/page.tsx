import { ProductsResponse } from "@/app/_Interface/productsInterface";
import Link from "next/link";
import AddToCard from "@/app/_Componants/AddToCart/AddToCart";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { id } = await params;

  // Fetch category details
  const categoryRes = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
    { cache: "no-store" }
  );

  // Fetch products by category
  const productsRes = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category=${id}`,
    { cache: "no-store" }
  );

  if (!categoryRes.ok) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold">Category not found</h1>
        <p className="text-gray-500 mt-2">The category you're looking for doesn't exist.</p>
      </div>
    );
  }

  const categoryJson = await categoryRes.json();
  const category = categoryJson.data;

  let products: ProductsResponse["data"] = [];
  if (productsRes.ok) {
    const productsJson: ProductsResponse = await productsRes.json();
    products = productsJson.data;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{category?.name || "Category"}</h1>

      {products.length === 0 && (
        <p className="text-gray-500">No products in this category.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product._id} className="border p-4 rounded shadow hover:shadow-lg transition-shadow">
            <Link href={`/products/${product._id}`}>
              <img
                src={product.imageCover}
                alt={product.title}
                className="w-full h-40 object-cover rounded mb-2"
              />
              <h2 className="font-semibold">{product.title}</h2>
              <p className="text-sm text-gray-500">{product.brand?.name}</p>
              <p className="font-bold">{product.price} EGP</p>
            </Link>

            <AddToCard productId={product._id} />
          </div>
        ))}
      </div>
    </div>
  );
}
