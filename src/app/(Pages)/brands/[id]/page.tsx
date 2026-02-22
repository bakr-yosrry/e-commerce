import { ProductsResponse } from "@/app/_Interface/productsInterface";
import AddToCard from "@/app/_Componants/AddToCart/AddToCart";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BrandPage({ params }: Props) {
  const { id } = await params;

  // Fetch brand details
  const brandRes = await fetch(
    `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
    { cache: "no-store" }
  );

  // Fetch products by brand
  const productsRes = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,
    { cache: "no-store" }
  );

  if (!brandRes.ok) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold">Brand not found</h1>
        <p className="text-gray-500 mt-2">The brand you're looking for doesn't exist.</p>
      </div>
    );
  }

  const brandJson = await brandRes.json();
  const brand = brandJson.data;

  let products: ProductsResponse["data"] = [];
  if (productsRes.ok) {
    const productsJson: ProductsResponse = await productsRes.json();
    products = productsJson.data;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{brand?.name || "Brand"}</h1>

      {products.length === 0 && (
        <p className="text-gray-500">No products in this brand.</p>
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
              <p className="text-sm text-gray-500">{product.category?.name}</p>
              <p className="font-bold">{product.price} EGP</p>
            </Link>

            <AddToCard productId={product._id} />
          </div>
        ))}
      </div>
    </div>
  );
}
