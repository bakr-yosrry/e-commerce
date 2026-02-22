import Link from "next/link";
import Image from "next/image";
import NavBar from "./_Componants/NavBar";
import { ProductsResponse } from "./_Interface/productsInterface";

// Server component to fetch products
async function getFeaturedProducts(): Promise<ProductsResponse> {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/products?limit=8', {
    cache: 'no-store'
  });
  return res.json();
}

async function getCategories() {
  const res = await fetch('https://ecommerce.routemisr.com/api/v1/categories?limit=6', {
    cache: 'no-store'
  });
  return res.json();
}

export default async function Home() {
  const productsData = getFeaturedProducts();
  const categoriesData = getCategories();
  
  const [products, categories] = await Promise.all([productsData, categoriesData]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative mt-5 bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Welcome to <span className="text-yellow-400">Bakr-Store</span>
              </h1>
              <p className="text-xl mb-6 text-gray-200">
                Discover amazing products at unbeatable prices
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <Link 
                  href="/products" 
                  className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  Shop Now
                </Link>
                <Link 
                  href="/categories" 
                  className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition"
                >
                  Browse Categories
                </Link>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative w-full h-64 md:h-80">
                <Image
                  src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800"
                  alt="Shopping"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">
            Shop by <span className="text-yellow-500">Category</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.data?.slice(0, 6).map((category: any) => (
              <Link 
                key={category._id} 
                href={`/categories/${category._id}`}
                className="group"
              >
                <div className="border-2 border-gray-200 rounded-lg p-4 text-center hover:border-yellow-400 hover:shadow-lg transition duration-300">
                  <div className="relative w-full h-20 mb-3">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <h3 className="font-semibold text-slate-800 group-hover:text-yellow-500 transition">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              href="/categories" 
              className="inline-block border-2 border-slate-900 px-6 py-2 rounded-lg font-semibold hover:bg-slate-900 hover:text-white transition"
            >
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $100</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">100% secure checkout</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-600">Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">
            Featured <span className="text-yellow-500">Products</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.data?.slice(0, 8).map((product: any) => (
              <Link 
                key={product.id} 
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
                  <div className="relative w-full h-48">
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-300"
                    />
                    {product.priceAfterDiscount && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                        SALE
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-800 mb-2 line-clamp-2 group-hover:text-yellow-600 transition">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-500 flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.round(product.ratingsAverage) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </span>
                      <span className="text-gray-500 text-sm">({product.ratingsQuantity})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.priceAfterDiscount ? (
                        <>
                          <span className="text-lg font-bold text-red-500">${product.priceAfterDiscount}</span>
                          <span className="text-sm text-gray-400 line-through">${product.price}</span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-slate-900">${product.price}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link 
              href="/products" 
              className="inline-block bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-700 transition"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-300 mb-6">Get the latest updates on new products and upcoming sales</p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button 
              type="submit" 
              className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
