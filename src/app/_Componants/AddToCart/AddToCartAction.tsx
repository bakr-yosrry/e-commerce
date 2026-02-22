'use server'

import { authOptions } from "@/auth";
import { getServerSession } from "next-auth/next";

export default async function AddToCartAction(productId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("UNAUTHORIZED");
  }

  const response = await fetch(
    "https://ecommerce.routemisr.com/api/v1/cart",
    {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        token: session.user.token,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  const data = await response.json();
  return data;
}