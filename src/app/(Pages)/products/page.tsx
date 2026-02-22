import AddToCard from "@/app/_Componants/AddToCart/AddToCart";
import { ProductsResponse } from "@/app/_Interface/productsInterface"

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {  Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";



export default async function Products() {

   const response = await fetch('https://ecommerce.routemisr.com/api/v1/products')
   const {data : products} : ProductsResponse = await response.json();
  
  


  return <>
    <div className="md:pt-6 pt-30 container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((product)=>
    <Card key={product.id} className=" mx-auto w-full max-w-sm pt-0">
      <div className="" />
      <Link href={`/products/${product.id}`} className="block">
      <Image
        src={product.imageCover}
        height={300}
        width={200}
        alt="Event cover "
        className="w-full"
      />
      <CardHeader>
        <CardDescription className="line-clamp-1">
         {product.brand.name}
        </CardDescription>
        <CardTitle>{product.title}</CardTitle>
        <CardDescription>
         {product.category.name}
        </CardDescription>
        <div className="flex gap-2">
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <CardDescription>{product.ratingsAverage}</CardDescription>
        </div>
        <CardDescription>{product.price} EGP</CardDescription>
      </CardHeader>
      </Link>
      <AddToCard productId={product._id}/>
    </Card>)}
    </div>
  </>
}

  
