"use server"

import { authOptions } from "@/auth"
import { getServerSession } from "next-auth"

export async function resetPassword(email: string, newPassword: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    return { message: "Please login first", status: "error" };
  }

  // Try v2 API which accepts email in body
  const response = await fetch('https://ecommerce.routemisr.com/api/v2/auth/reset-password', {
    method: 'POST',
    headers: {
      token: session.user.token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, newPassword })
  })

  const data = await response.json()
  return data;
}
