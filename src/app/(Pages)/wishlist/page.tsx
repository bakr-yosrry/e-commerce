import Wishlist from "@/app/_Componants/Wishlist/Wishlist";
import { WishlistResponse } from "@/app/_Interface/WishlistInterface";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  
  // Redirect to login if not authenticated
  if (!session?.user?.token) {
    redirect("/login");
  }
  
  let wishlistData: WishlistResponse | null = null;
  
  try {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
      headers: {
        token: session.user.token as string
      },
      cache: 'no-store'
    });
    
    if (response.ok) {
      const data = await response.json();
      
      if (data && data.status === "success" && Array.isArray(data.data)) {
        wishlistData = {
          status: data.status,
          count: data.count || data.data.length || 0,
          data: data.data
        };
      }
    }
  } catch (error) {
    console.error("Error fetching wishlist:", error);
  }

  return (
    <Wishlist wishlistData={wishlistData || undefined} />
  );
}
