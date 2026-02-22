import { Product } from "@/app/_Interface/productsInterface";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartIcon, ShoppingCart, Star } from "lucide-react";
import { Params } from "next/dist/server/request/params"; 
import Slider from "@/app/_Componants/Slider/Slider";
import AddToCard from "@/app/_Componants/AddToCart/AddToCart";

export default async function ProductsDetails({ params }: { params: Params }) 
{ 

    const x = await params;
    
    const productId = x.productId;
 
    const id = String(productId);
    
    
    
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/products/' + id);
        
        const data: { data: Product } = await response.json(); 
        const product = data.data;
        
        
        return <>
        <div className="md:pt-6 pt-30">

          <Card className=" grid grid-cols-1 md:grid-cols-3 items-center">
          <div>
           <Slider images={product.images} title={product.title}/>          
          </div>
          <div className="p-4 space-y-5 col-span-2 ">
            <CardHeader>
        <CardDescription className="">
         {product.brand.name}
        </CardDescription>
        <CardTitle>{product.title}</CardTitle>
        <CardAction>{product.category.name}</CardAction>
        <CardDescription>
         {product.description}
        </CardDescription>
        </CardHeader>
        <div className="flex gap-2 ms-5">
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <Star fill="true" className="fill-yellow-400 text-yellow-400"/>
          <CardDescription>{product.ratingsAverage}</CardDescription>
        </div>
        <CardDescription className="ms-5">{product.price} EGP</CardDescription>
      <AddToCard productId={product._id}/>
          </div>
          
        </Card>
        </div>
        
        </>
   
}