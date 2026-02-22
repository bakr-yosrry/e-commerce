"use client";

import { WishlistResponse } from "@/app/_Interface/WishlistInterface";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { removeFromWishlist } from "../wishlistActions";
import { Loader2, Heart } from "lucide-react";

export function formatSalery(num: number) {
  return new Intl.NumberFormat("en-us", {
    style: "currency",
    currency: "EGP",
  }).format(num);
}

export default function Wishlist({ wishlistData }: { wishlistData: WishlistResponse | null | undefined }) {
  const [wishlist, setWishlist] = useState<WishlistResponse | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (wishlistData) {
      setWishlist(wishlistData);
    }
  }, [wishlistData]);

  async function handleRemove(productId: string) {
    setRemoving(productId);
    const res = await removeFromWishlist(productId);
    
    if (res && res.status === "success") {
      if (wishlist && wishlist.data) {
        const updatedItems = wishlist.data.filter((item) => item._id !== productId);
        const updatedWishlist = {
          ...wishlist,
          data: updatedItems,
          count: updatedItems.length
        };
        setWishlist(updatedWishlist);
        
        // Dispatch with correct count
        dispatchEvent(
          new CustomEvent("wishlistUpdate", {
            detail: updatedItems.length,
          })
        );
      }
      router.refresh();
    }
    setRemoving(null);
  }

  const wishlistItems = wishlist?.data;
  const hasItems = Array.isArray(wishlistItems) && wishlistItems.length > 0;

  if (!hasItems) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center flex-col mt-20">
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
        {wishlist?.count || 0} items in your wishlist
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6 min-h-screen">
        <div className="lg:col-span-2 space-y-4">
          {wishlistItems.map((item) => (
            <div
              key={item._id || item.id}
              className="border bg-white relative p-5 shadow-sm rounded-2xl"
            >
              {removing === (item._id || item.id) && (
                <div className="absolute inset-0 flex items-center bg-white/80 justify-center z-10">
                  <Loader2 className="animate-spin" />
                </div>
              )}
              <div className="flex gap-3 p-5 rounded-2xl">
                <img
                  src={item.imageCover}
                  alt={item.title}
                  className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                />

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-base md:text-lg line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm mt-1 text-muted-foreground">
                        {item.brand?.name || ""} .{" "}
                        {item.category?.name || ""}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-semibold">
                        {formatSalery(item.price)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <Link href={`/products/${item._id || item.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>

                    <button
                      aria-label="remove"
                      onClick={() => handleRemove(item._id || item.id)}
                      disabled={removing === (item._id || item.id)}
                      className="text-destructive hover:underline text-sm cursor-pointer disabled:opacity-50"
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
                  {wishlist?.count || 0}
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
