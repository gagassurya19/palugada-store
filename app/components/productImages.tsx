'use client'

import * as React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface ProductImagesProps {
  images: string[];
  thumbnail: string;
  title: string;
}

export default function ProductImages({
  images,
  thumbnail,
  title,
}: ProductImagesProps) {
  const allImages = images && images.length > 0 ? images : [thumbnail];
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeImage = allImages[activeIndex] ?? thumbnail;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-square bg-gray-50 rounded-xl border overflow-hidden">
        <Image
          src={activeImage}
          alt={title}
          fill
          className="object-contain p-4"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {allImages.length > 1 && (
        <Carousel opts={{ align: "start" }} className="w-full">
          <CarouselContent>
            {allImages.map((img, index) => (
              <CarouselItem key={index} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
                <button type="button" onClick={() => setActiveIndex(index)} className="w-full p-1">
                  <Card className={`overflow-hidden ${index === activeIndex
                      ? "ring-2 ring-gray-500"
                      : "ring-1 ring-transparent"
                    }`}
                  >
                    <CardContent className="relative aspect-video p-2">
                      <Image
                        src={img}
                        alt={`${title} ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 25vw, 15vw"
                      />
                    </CardContent>
                  </Card>
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </div>
  );
}

