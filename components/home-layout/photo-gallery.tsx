"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface Photo {
  title?: string;
  imageUrl: string;
  rank?: number;
}

interface PhotoGalleryProps {
  photos: Photo[];
  sectionTitle?: string;
}

export default function PhotoGallery({
  photos,
  sectionTitle = "Photo Gallery",
}: PhotoGalleryProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    if (mediaPath.startsWith("http")) return mediaPath;
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
    return `${baseUrl}/${mediaPath}`;
  };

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
    setCurrentIndex((prev) => (prev + 1) % photos.length);

  const prevImage = () =>
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));

  const handleShare = () => {
    const imageUrl = getMediaUrl(photos[currentIndex].imageUrl);
    if (navigator.share) {
      navigator.share({ title: "Photo", url: imageUrl });
    } else {
      navigator.clipboard.writeText(imageUrl);
      alert("Image link copied to clipboard!");
    }
  };

  if (!photos || photos.length === 0) return null;

  return (
    <>
      <section
        id="gallery"
        className="py-8      md:py-12 lg:py-16 xl:py-16 bg-white">
        <div className="container-fluid px-4 md:px-6 lg:px-8 bg-white   ">
          <AnimatedSection>
            <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                {sectionTitle}
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => carouselApi?.scrollPrev()}
                    disabled={!canScrollPrev}
                    className="h-10 w-10 rounded-full border-2 border-black text-black 
                    hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200">
                    <ArrowLeft className="h-5 w-5" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => carouselApi?.scrollNext()}
                    disabled={!canScrollNext}
                    className="h-10 w-10 rounded-full border-2 border-black text-black 
                    hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200">
                    <ArrowRight className="h-5 w-5" />
                    <span className="sr-only">Next slide</span>
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Carousel
              opts={{
                align: "start",
              }}
              setApi={setCarouselApi}
              className="w-full">
              <CarouselContent className="-ml-2 md:-ml-4">
                {photos.map((photo, index) => (
                  <CarouselItem
                    key={index}
                    className={`${
                      index === photos.length - 1
                        ? "pr-2 md:pr-4 pl-2 md:pl-4"
                        : "pl-2 md:pl-4"
                    } basis-[80%] sm:basis-1/2 lg:basis-1/3 flex transition-all duration-300`}>
                    <Card className="group bg-white border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                      <div className="relative overflow-hidden cursor-pointer w-full aspect-video">
                        {photo.imageUrl ? (
                          <Image
                            src={getMediaUrl(photo.imageUrl)}
                            alt={photo.title || `Photo ${index + 1}`}
                            fill
                            onClick={() => openLightbox(index)}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-200">
                            <p className="text-gray-500">No image</p>
                          </div>
                        )}
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </AnimatedSection>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && photos[currentIndex].imageUrl && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-50">
            ✕
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white text-3xl hover:text-gray-300 select-none z-50">
            ‹
          </button>

          {/* Image with Zoom */}
          <div className="relative max-w-6xl max-h-[80vh] overflow-hidden flex items-center justify-center">
            <img
              src={getMediaUrl(photos[currentIndex].imageUrl)}
              alt={photos[currentIndex].title || `Photo ${currentIndex + 1}`}
              style={{ transform: `scale(${zoom})` }}
              className="object-contain max-h-[80vh] transition-transform duration-200"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 text-white text-3xl hover:text-gray-300 select-none z-50">
            ›
          </button>

          {/* Controls */}
          <div className="absolute bottom-6 flex gap-6 text-white z-50">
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