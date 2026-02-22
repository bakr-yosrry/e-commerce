import Cart from '@/app/_Componants/Cart/Cart'
import { CartResponse } from '@/app/_Interface/CartInterface';
import { authOptions } from '@/auth'
import { getServerSession } from 'next-auth'

export default async function CartPage() {
  
  const session = await getServerSession(authOptions);
  const response = await fetch('https://ecommerce.routemisr.com/api/v2/cart', {
    headers:{
      token: session?.user?.token as string
    }
  }) 
  const data : CartResponse = await response.json()
  

  return <>
    <Cart cartData={data.numOfCartItems == 0? null : data}/>
  </>
}
