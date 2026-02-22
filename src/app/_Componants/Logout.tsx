"use client"
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function Logout() {
  const router = useRouter()
  
  async function handleLogout() {
    // إرسال حدث لتحديث السلة في Nav (reset to 0)
    window.dispatchEvent(new CustomEvent('cartUpdate', { detail: 0 }))
    await signOut({ redirect: false })
    router.refresh() // لتحديث الـ Server Components (NavBar)
    setTimeout(() => router.push('/'), 1)
  }
  
  return <>
  <DropdownMenuItem onClick={handleLogout}>
    Logout
  </DropdownMenuItem>
  </>
}
