"use client"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

export default function curousel({images , title} : {images : string[] , title : string}) {
  return <>
  <Carousel opts={{loop : true}}plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
  <CarouselContent>
{ images.map((img , index)=> 
 <CarouselItem key={index}> <Image src={img} height={800} width={600} alt={title} className="w-full"/>
 </CarouselItem>
)}    
  </CarouselContent>
</Carousel>
  </>
}
