"use client";
import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";
import { HeartIcon, Loader2, ShoppingCart } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import AddToCartAction from "./AddToCartAction";
import { useRouter } from "next/navigation";
import { addToWishlist, removeFromWishlist, getWishlistCount } from "../wishlistActions";

export default function AddToCard({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const router = useRouter()
  
  async function addtocart(productId: string) {
    try {
      setLoading(true)
      const res = await AddToCartAction(productId)

      if (res?.status === "success") {
        toast.success(res.message);
        dispatchEvent( new CustomEvent('cartUpdate' , {detail: res.numOfCartItems}))
      } else {
        toast.error(res?.message || "Something went wrong");
      }
    } catch (error: any) {
      router.push("/login");
    }
    setLoading(false)
  }

  async function toggleWishlist(productId: string) {
    try {
      setWishlistLoading(true);
      
      const res = await addToWishlist(productId);
      
      if (res && res.status === "success") {
        toast.success(res.message);
        // Get updated wishlist count using server action
        const countData = await getWishlistCount();
        dispatchEvent(new CustomEvent("wishlistUpdate", { detail: countData.count || 0 }));
      } else if (res && res.status === "fail" && res.message?.includes("already")) {
        // Product already in wishlist, try to remove it
        const removeRes = await removeFromWishlist(productId);
        if (removeRes && removeRes.status === "success") {
          toast.success("Removed from wishlist");
          // Get updated wishlist count using server action
          const countData = await getWishlistCount();
          dispatchEvent(new CustomEvent("wishlistUpdate", { detail: countData.count || 0 }));
        }
      } else {
        toast.error(res?.message || "Something went wrong");
      }
    } catch (error: any) {
      router.push("/login");
    }
    setWishlistLoading(false);
  }

  return (
    <>
      <CardFooter className="gap-2">
        <Button
          disabled={loading}
          onClick={() =>addtocart(productId)
          }
          className="grow"
        >
          {loading ? (
            <Loader2 className="animate-spin text-white" />
          ) : (
            <ShoppingCart className="text-white" />
          )}
          Add Cart
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={wishlistLoading}
          onClick={() => toggleWishlist(productId)}
        >
          {wishlistLoading ? (
            <Loader2 className="animate-spin h-4 w-4" />
          ) : (
            <HeartIcon className="h-4 w-4" />
          )}
        </Button>
      </CardFooter>
    </>
  );
}
