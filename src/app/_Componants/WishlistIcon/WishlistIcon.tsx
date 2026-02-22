'use client'

import { Heart } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface Props {
  serverWishlistCount: number
}

export default function WishlistIcon({ serverWishlistCount }: Props) {

  const [wishlistCount, setWishlistCount] = useState(serverWishlistCount)

  // ✅ الاستماع لتحديثات Wishlist
  useEffect(() => {
    function handleWishlistUpdate(e: any) {
      setWishlistCount(e.detail)
    }

    window.addEventListener("wishlistUpdate", handleWishlistUpdate)

    return () => {
      window.removeEventListener("wishlistUpdate", handleWishlistUpdate)
    }
  }, [])

  return (
    <Link href="/wishlist">
      <div className="relative inline-block">
        <Heart />

        {wishlistCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-1 rounded-full">
            {wishlistCount}
          </span>
        )}
      </div>
    </Link>
  )
}
