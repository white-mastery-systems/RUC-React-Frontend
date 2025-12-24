"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface GalleryImage {
  title: string;
  description?: string;
  imageUrl: string;
}

interface SportGalleryProps {
  images: GalleryImage[];
  sectionTitle?: string;
}

export default function SportGallery({
  images,
  sectionTitle = "Photo Gallery",
}: SportGalleryProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  // Update scroll states
  useEffect(() => {
    if (!carouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };

    updateScrollState();
    carouselApi.on("select", updateScrollState);
    carouselApi.on("reInit", updateScrollState);

    return () => {
      carouselApi.off("select", updateScrollState);
      carouselApi.off("reInit", updateScrollState);
    };
  }, [carouselApi]);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    setZoom(1);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () =>
    setCurrentIndex((prev) => (prev + 1) % images.length);

  const prevImage = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const handleShare = () => {
    const imageUrl = images[currentIndex].imageUrl;
    if (navigator.share) {
      navigator.share({ title: "Photo", url: imageUrl });
    } else {
      navigator.clipboard.writeText(imageUrl);
      alert("Image link copied to clipboard!");
    }
  };

  if (!images || images.length === 0) return null;

  return (
    <>
      <section
        id="gallery"
        className="w-full pb-12 md:pb-16 lg:pb-28 xl:pb-36 bg-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {sectionTitle}
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollPrev()}
                  disabled={!canScrollPrev}
                  className="h-8 w-8 rounded-full border border-border/30 text-foreground 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollNext()}
                  disabled={!canScrollNext}
                  className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setCarouselApi}
            className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {images.map((image, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    index === images.length - 1
                      ? "pr-2 md:pr-4 pl-2 md:pl-4"
                      : "pl-2 md:pl-4"
                  } basis-[80%] sm:basis-1/2 lg:basis-1/3 flex transition-all duration-300`}>
                  <Card className="group bg-white border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div className="relative overflow-hidden cursor-pointer w-full aspect-video">
                      <Image
                        src={image.imageUrl}
                        alt={image.title}
                        fill
                        onClick={() => openLightbox(index)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300">
            ✕
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white text-3xl hover:text-gray-300 select-none">
            ‹
          </button>

          {/* Image with Zoom */}
          <div className="relative max-w-6xl max-h-[80vh] overflow-hidden flex items-center justify-center">
            <img
              src={images[currentIndex].imageUrl}
              alt={images[currentIndex].title}
              style={{ transform: `scale(${zoom})` }}
              className="object-contain max-h-[80vh] transition-transform duration-200"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 text-white text-3xl hover:text-gray-300 select-none">
            ›
          </button>

          {/* Controls */}
          <div className="absolute bottom-6 flex gap-6 text-white">
            <button
              onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
              className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
              Zoom +
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(z - 0.2, 1))}
              className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
              Zoom –
            </button>
            <button
              onClick={handleShare}
              className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
              Share
            </button>
          </div>
        </div>
      )}
    </>
  );
}