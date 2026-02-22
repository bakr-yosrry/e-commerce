'use client'

import { ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface Props {
  serverCartNum: number
  cartId?: string
}

export default function CartIcon({ serverCartNum, cartId }: Props) {

  const [cartNum, setCartNum] = useState(serverCartNum)

  // ✅ تخزين cartId بأمان
  useEffect(() => {
    if (cartId) {
      localStorage.setItem('cartId', cartId)
    }
  }, [cartId])

  // ✅ الاستماع لتحديثات الكارت
  useEffect(() => {
    function handleCartUpdate(e: any) {
      setCartNum(e.detail)
    }

    window.addEventListener("cartUpdate", handleCartUpdate)

    return () => {
      window.removeEventListener("cartUpdate", handleCartUpdate)
    }
  }, [])

  return (
    <Link href="/cart">
      <div className="relative inline-block">
        <ShoppingCart />

        {cartNum > 0 && (
          <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-1 rounded-full">
            {cartNum}
          </span>
        )}
      </div>
    </Link>
  )
}