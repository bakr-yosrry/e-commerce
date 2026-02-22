"use client";

import { WishlistResponse, WishlistItem } from "@/app/_Interface/WishlistInterface";
import { getWishlist, removeFromWishlist } from "@/app/_Componants/wishlistActions";
import { useEffect, useState } from "react";
import { Loader2, Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function formatSalery(num: number) {
  return new Intl.NumberFormat("en-us", {
    style: "currency",
    currency: "EGP",
  }).format(num);
}

export default function WishlistClient() {
  const [wishlist, setWishlist] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchWishlist();
  }, []);

  async function fetchWishlist() {
    setLoading(true);
    setError(null);
    try {
      const data: any = await getWishlist();
      
      if (!data) {
        setWishlist(null);
      } else if (data.status === "success" && Array.isArray(data.data)) {
        setWishlist(data);
      } else if (data.status === "fail" || data.message === "fail") {
        setError("Not authorized. Please login.");
      } else {
        setWishlist(null);
      }
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      setError("Failed to load wishlist");
    }
    setLoading(false);
  }

  async function handleRemove(productId: string) {
    setRemoving(productId);
    const res = await removeFromWishlist(productId);
    
    if (res.status === "success") {
      const updated: any = await getWishlist();
      
      if (updated && updated.status === "success") {
        setWishlist(updated);
        dispatchEvent(
          new CustomEvent("wishlistUpdate", {
            detail: updated.count || 0,
          })
        );
      } else {
        setWishlist(null);
        dispatchEvent(
          new CustomEvent("wishlistUpdate", {
            detail: 0,
          })
        );
      }
      router.refresh();
    }
    setRemoving(null);
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="animate-spin h-8 w-8" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center flex-col">
        <h2 className="text-2xl mb-3 text-red-500">{error}</h2>
        <Link href="/login">
          <Button>Please Login</Button>
        </Link>
      </div>
    );
  }

  if (!wishlist || !wishlist.data || wishlist.data.length === 0) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center flex-col">
        <Heart className="h-16 w-16 text-gray-300 mb-4" />
        <h2 className="text-2xl mb-3">Your Wishlist Is Empty</h2>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 mt-20 lg:mt-0">
      <h1 className="text-3xl font-bold">My Wishlist</h1>
      <p className="mt-1 text-muted-foreground">
        {wishlist.count} items in your wishlist
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6 min-h-screen">
        <div className="lg:col-span-2 space-y-4">
          {wishlist.data.map((item: any) => (
            <div
              key={item._id || item.product?._id || Math.random()}
              className="border bg-white relative p-5 shadow-sm rounded-2xl"
            >
              {removing === item.product?._id && (
                <div className="absolute inset-0 flex items-center bg-white/80 justify-center z-10">
                  <Loader2 className="animate-spin" />
                </div>
              )}
              <div className="flex gap-3 p-5 rounded-2xl">
                <img
                  src={item.product?.imageCover || ""}
                  alt={item.product?.title || "Product"}
                  className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                />

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base md:text-lg line-clamp-2">
                        {item.product?.title || "Product"}
                      </h3>
                      <p className="text-sm mt-1 text-muted-foreground">
                        {item.product?.brand?.name || ""} .{" "}
                        {item.product?.category?.name || ""}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-semibold">
                        {formatSalery(item.product?.price || 0)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <Link href={`/products/${item.product?._id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>

                    <button
                      aria-label="remove"
                      onClick={() => handleRemove(item.product?._id)}
                      disabled={removing === item.product?._id}
                      className="text-destructive hover:underline text-sm cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1 sticky top-16 self-start">
          <div className="rounded-xl border p-5 shadow-sm bg-white">
            <h2 className="text-lg font-semibold">Wishlist Summary</h2>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Total Items
                </span>
                <span className="font-semibold">
                  {wishlist.count}
                </span>
              </div>
            </div>

            <Link href="/products" className="block">
              <button className="w-full mt-4 rounded-xl border-2 py-2 hover:bg-accent transition">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
