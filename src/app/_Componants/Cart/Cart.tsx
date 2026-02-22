"use client";
import { CartResponse } from "@/app/_Interface/CartInterface";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearCart, deleteProduct, updateProduct } from "../cartActions";
import {  Loader2 } from "lucide-react";
import CheckIcon from '@/app/_Componants/CheckIcon/CheckIcon'

export function formatSalery(num: number) {
  return new Intl.NumberFormat("en-us", {
    style: "currency",
    currency: "EGP",
  }).format(num);
}

export default function Cart({ cartData }: { cartData: CartResponse | null }) {
  const [cart, setCart] = useState<CartResponse | null>(cartData || null);
  const [cartNum, setCartNum] = useState(cartData?.numOfCartItems || 0)
  const [loading, setloading] = useState<string | null>(null);
  const router = useRouter();

useEffect(() => {
  dispatchEvent(
    new CustomEvent("cartUpdate", {
      detail: cart?.numOfCartItems ?? 0,
    })
  );
}, [cart?.numOfCartItems]);

  async function deleteProductCart(productId: string) {
    setloading(productId)
    const response: CartResponse = await deleteProduct(productId)
    if (response.status === "success") {
      setCart(response)
      dispatchEvent(new CustomEvent ('cartUpdate' , {detail : response.numOfCartItems}))
    }
    setloading(null)
  }

  async function updateProductCart(productId: string, count: number) {
    setloading(productId)
    const response: CartResponse = await updateProduct(productId, count)
    if (response.status === "success") {
      setCart(response)
      dispatchEvent(new CustomEvent ('cartUpdate' , {detail : response.numOfCartItems}))
    }
    setloading(null)
  }

 async function clearCartAction() {
  setloading("clear");
  const response: CartResponse = await clearCart();
  if (response.message === "success") {
    setCart(null)
    dispatchEvent(new CustomEvent ('cartUpdate' , {detail : 0}))
    router.refresh(); // لتحديث الـ Server Components (CartPage و NavBar)
  }
  setloading(null);
}

  
  return (
    <>
      {cart ? (
        <div className="container mx-auto px-4 py-6 mt-20 lg:mt-0">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>

          <p className="mt-1 text-muted-foreground">
            {cart.numOfCartItems} items in your cart
          </p>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6 min-h-screen">
            {/* Products Section */}
            <div className="lg:col-span-2 space-y-4 ">
              {cart.data.products.map((product) => (
                <div
                  key={product.product._id}
                  className="border bg-white relative p-5 shadow-sm rounded-2xl"
                >
                  {loading == product.product._id && (
                    <div className="absolute inset-0 flex items-center bg-white/80 justify-center">
                      <Loader2 className="animate-spin" />
                    </div>
                  )}
                  <div className="flex gap-3 p-5 rounded-2xl">
                    <img
                      src={product.product.imageCover}
                      alt={product.product.title}
                      className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                    />

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-base md:text-lg line-clamp-2">
                            {product.product.title}
                          </h3>
                          <p className="text-sm mt-1 text-muted-foreground">
                            {product.product.brand.name} .{" "}
                            {product.product.category.name}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-semibold">
                            {formatSalery(product.price)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                          disabled={product.count ==1}
                            aria-label="decrease"
                            className="size-8 rounded-lg border hover:bg-accent"
                            onClick={()=> updateProductCart(product.product._id , product.count -1)}
                          >
                            -
                          </button>

                          <span className="w-6 text-center font-medium">
                            {product.count}
                          </span>

                          <button
                          disabled={product.count == product.product.quantity}
                            aria-label="increase"
                            className="size-8 rounded-lg border hover:bg-accent"
                            onClick={()=> updateProductCart(product.product._id , product.count +1)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          aria-label="remove"
                          onClick={() => deleteProductCart(product.product._id)}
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

            {/* Order Summary */}
            <div className="lg:col-span-1 sticky top-16 self-start">
              <div className="rounded-xl border p-5 shadow-sm bg-white">
                <h2 className="text-lg font-semibold">Order Summary</h2>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Subtotal ({cart.numOfCartItems} items)
                    </span>
                    <span className="font-semibold">
                      {formatSalery(cart.data.totalCartPrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Shipping
                    </span>
                    <span className="text-emerald-600 font-medium">Free</span>
                  </div>
                </div>

                <div className="my-4 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">Total</span>
                    <span className="font-bold text-base">
                      {formatSalery(cart.data.totalCartPrice)}
                    </span>
                  </div>

                  <button className="w-full mt-4 rounded-xl border-2 py-2 hover:bg-accent transition">
                    Continue Shopping
                  </button>
                   <CheckIcon cartId={cart.cartId}/>
                </div>

                <Button
                  onClick={()=> clearCartAction()} 
                  variant="outline"
                  className="text-destructive hover:text-destructive mt-2 w-full flex items-center justify-center gap-2"
                >
                  {loading == "clear" && 
                    <Loader2 className="animate-spin w-4 h-4" />
                  }
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[60vh] flex justify-center items-center flex-col">
          <h2 className="text-2xl mb-3"> Your Cart Is Empty</h2>
          <Link href={"/products"}>
            <Button>ADD Ones</Button>
          </Link>
        </div>
      )}
    </>
  );
}
