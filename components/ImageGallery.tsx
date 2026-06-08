"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const displayImages = images.length > 0 ? images : ["/images/hero-home.jpg"];
  const activeImage = displayImages[activeIdx];

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Large Main Image display */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-brand-gold/15 bg-zinc-950/40">
        <Image
          src={activeImage}
          alt={`${productName} - View ${activeIdx + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-all duration-700 hover:scale-105"
        />
      </div>

      {/* Thumbnails list */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {displayImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIdx(index)}
              className={`relative w-20 aspect-[3/4] flex-shrink-0 overflow-hidden border transition-all duration-300 ${
                activeIdx === index
                  ? "border-brand-gold ring-1 ring-brand-gold/50"
                  : "border-brand-gold/15 hover:border-brand-gold/50 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
