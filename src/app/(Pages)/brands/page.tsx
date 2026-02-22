interface Brand {
  _id: string;
  name: string;
  image?: string;
}

interface BrandsResponse {
  status: string;
  data: Brand[];
}

export default async function Brands() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
    cache: "no-store",
  });
  
  if (!res.ok) {
    return (
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Brands</h1>
        <p className="text-red-500">Failed to load brands. Please try again later.</p>
      </div>
    );
  }
  
  const json: BrandsResponse = await res.json();
  const brands = json.data;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Brands</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.map((brand) => (
          <a
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="p-4 border rounded hover:bg-gray-100 text-center transition-all hover:shadow-lg"
          >
            {brand.image && (
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-32 object-cover rounded mb-2"
              />
            )}
            <span className="font-semibold">{brand.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
