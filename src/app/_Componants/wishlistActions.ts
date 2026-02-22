"use server"

import { authOptions } from "@/auth"
import { getServerSession } from "next-auth"

export async function getWishlist() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.token) {
    return { status: "fail", message: "Not authenticated" };
  }
  
  const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    headers: {
      token: session.user.token as string
    },
    cache: 'no-store'
  });
  const data = await response.json();
  return data;
}

export async function getWishlistCount() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.token) {
    return { count: 0 };
  }
  
  const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    headers: {
      token: session.user.token as string
    },
    cache: 'no-store'
  });
  const data = await response.json();
  return { count: data.count || 0 };
}

export async function addToWishlist(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    return { status: "fail", message: "Not authenticated" };
  }

  const response = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    method: 'POST',
    headers: {
      token: session.user.token as string,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ productId })
  });
  const data = await response.json();
  return data;
}

export async function removeFromWishlist(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    return { status: "fail", message: "Not authenticated" };
  }

  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
    method: 'DELETE',
    headers: {
      token: session.user.token as string
    }
  });
  const data = await response.json();
  return data;
}
