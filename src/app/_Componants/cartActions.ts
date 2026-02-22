"use server"

import { authOptions } from "@/auth"
import { getServerSession } from "next-auth"
import { json, number } from "zod";
import { ShippingAdderss } from "../_Interface/CartInterface";

export async function deleteProduct(productId : string) {
    const session = await getServerSession(authOptions);

    const response = await fetch ('https://ecommerce.routemisr.com/api/v2/cart/'+ productId ,{
        method:'DELETE'
        ,headers:{
            token: session?.user?.token as string
        }
    })
    const data = await response.json()

    return data;
}

export async function updateProduct(productId : string,count : number)  {
    const session = await getServerSession(authOptions);

    const response = await fetch ('https://ecommerce.routemisr.com/api/v2/cart/'+ productId ,{
        method:'PUT'
        ,headers:{
            token: session?.user?.token as string,
            "Content-Type":"application/json"
        },
        body:JSON.stringify({count})
        
    })
    const data = await response.json()

    return data;
}

export async function checkOutAction(cartId : string,shippingAdderss : ShippingAdderss)  {
    const session = await getServerSession(authOptions);

    const response = await fetch (`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000` ,{
        method:'POST'
        ,headers:{
            token: session?.user?.token as string,
            "Content-Type":"application/json"
        },
        body:JSON.stringify({shippingAdderss})
        
    })
    const data = await response.json()

    return data;
}


export async function clearCart() {
    const session = await getServerSession(authOptions);

    const response = await fetch ('https://ecommerce.routemisr.com/api/v2/cart' ,{
        method:'DELETE'
        ,headers:{
            token: session?.user?.token as string
        }
    })
    const data = await response.json()

    return data;
}