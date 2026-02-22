import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logout from "./Logout";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { useSession } from "next-auth/react";
import { Badge, CarIcon } from "lucide-react";
import CartIcon from "./CartIcon/CartIcon";
import { CartResponse } from "../_Interface/CartInterface";
import Cart from "./Cart/Cart";
import WishlistIcon from "./WishlistIcon/WishlistIcon";
import { WishlistResponse } from "../_Interface/WishlistInterface";

export default async function NavBar() {
  const session = await getServerSession(authOptions)

let data : CartResponse | null = null
let wishlistData : WishlistResponse | null = null
  if (session) { 
    const response = await fetch('https://ecommerce.routemisr.com/api/v2/cart', 
      { headers:{ 
        token: session?.user?.token as string 
      }
     }) 
     data = await response.json() 

    const wishlistRes = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', 
      { headers:{ 
        token: session?.user?.token as string 
      }
     }) 
     wishlistData = await wishlistRes.json() }



  return (
    <>
      <div className="w-full bg-slate-400[148, 163, 184] shadow-2xl fixed top-0 left-0 z-50">
        <div className="container w-full py-5 mx-auto flex flex-col items-center md:flex-row md:justify-between gap-2 ">
          <Link href={"/"}>
            <div className="flex gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="border-2 border-black bg-black  rounded-md text-white size-8"
              >
                <path
                  strokeLinejoin="round"
                  d="M6.75 3.744h-.753v8.25h7.125a4.125 4.125 0 0 0 0-8.25H6.75Zm0 0v.38m0 16.122h6.747a4.5 4.5 0 0 0 0-9.001h-7.5v9h.753Zm0 0v-.37m0-15.751h6a3.75 3.75 0 1 1 0 7.5h-6m0-7.5v7.5m0 0v8.25m0-8.25h6.375a4.125 4.125 0 0 1 0 8.25H6.75m.747-15.38h4.875a3.375 3.375 0 0 1 0 6.75H7.497v-6.75Zm0 7.5h5.25a3.75 3.75 0 0 1 0 7.5h-5.25v-7.5Z"
                />
              </svg>

              <h2 className="text-2xl">Bakr-Store</h2>
            </div>
          </Link>
          <ul className="flex gap-4">
            <li>
              <Link href={"/products"}>Products</Link>
            </li>
            <li>
              <Link href={"/brands"}>Brands</Link>
            </li>
            <li>
              <Link href={"/categories"}>Categories</Link>
            </li>
          </ul>
          <div className="flex gap-4">
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                    />
                  </svg>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40" align="center">
                  <DropdownMenuGroup>
                    {session ? (
                      <>
                        <DropdownMenuLabel>
                          <Link href={"/resetPassword"}>Reset Password</Link>
                        </DropdownMenuLabel>
                        <DropdownMenuItem>
                          <Link href={"/cart"}>Cart</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Link href={"/wishlist"}>Wishlist</Link>
                        </DropdownMenuItem>
                        <Logout />
                      </>
                    ) : (
                      <>
                        <DropdownMenuItem>
                          <Link href={"/login"}>Login</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Link href={"/register"}>register</Link>
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {session && data && <CartIcon serverCartNum={data?.numOfCartItems} cartId={data?.data.cartOwner}/>}
            {session && wishlistData && <WishlistIcon serverWishlistCount={wishlistData?.count || 0}/>}
           
          </div>
        </div>
      </div>
    </>
  );
}
