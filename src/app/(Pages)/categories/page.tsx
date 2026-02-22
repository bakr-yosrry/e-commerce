import { CategoriesResponse } from "@/app/_Interface/category";
import Link from "next/link";

export default async function Categories() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
    cache: "no-store",
  });
  
  if (!res.ok) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Categories</h1>
        <p className="text-red-500">Failed to load categories. Please try again later.</p>
      </div>
    );
  }
  
  const json: CategoriesResponse = await res.json();
  const categories = json.data;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="p-4 border rounded hover:bg-gray-100 text-center transition-all hover:shadow-lg"
          >
            {category.image && (
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-32 object-cover rounded mb-2"
              />
            )}
            <span className="font-semibold">{category.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
