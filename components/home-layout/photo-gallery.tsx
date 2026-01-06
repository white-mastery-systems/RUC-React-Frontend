"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [hoveredPhotoCard, setHoveredPhotoCard] = useState<number | null>(null);
  const photoScrollContainerRef = useRef<HTMLDivElement>(null);
  const [photoTouchStart, setPhotoTouchStart] = useState<number | null>(null);
  const [photoTouchEnd, setPhotoTouchEnd] = useState<number | null>(null);
  const [photoIsDragging, setPhotoIsDragging] = useState(false);
  const [isPhotoScrollableLeft, setIsPhotoScrollableLeft] = useState(false);
  const [isPhotoScrollableRight, setIsPhotoScrollableRight] = useState(true);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    if (mediaPath.startsWith("http")) return mediaPath;
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";
    const normalizedPath = mediaPath.startsWith("/") ? mediaPath : `/${mediaPath}`;
    return `${baseUrl}${normalizedPath}`;
  };

  const checkPhotoScrollButtons = () => {
    if (!photoScrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } =
      photoScrollContainerRef.current;

    setIsPhotoScrollableLeft(scrollLeft > 0);
    setIsPhotoScrollableRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const container = photoScrollContainerRef.current;
    if (!container) return;

    checkPhotoScrollButtons();
    container.addEventListener("scroll", checkPhotoScrollButtons);

    return () =>
      container.removeEventListener("scroll", checkPhotoScrollButtons);
  }, []);

  const getPhotoScrollAmount = () => {
    if (photoScrollContainerRef.current) {
      const containerWidth = photoScrollContainerRef.current.clientWidth;
      if (window.innerWidth >= 1024) {
        return containerWidth / 3;
      } else if (window.innerWidth >= 768) {
        return containerWidth / 2;
      } else {
        return containerWidth / 1.2;
      }
    }
    return 300;
  };

  const scrollPhotoLeft = () => {
    if (photoScrollContainerRef.current) {
      const scrollAmount = getPhotoScrollAmount();
      photoScrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkPhotoScrollButtons, 300);
    }
  };

  const scrollPhotoRight = () => {
    if (photoScrollContainerRef.current) {
      const scrollAmount = getPhotoScrollAmount();
      photoScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkPhotoScrollButtons, 300);
    }
  };

  const handlePhotoTouchStart = (e: React.TouchEvent) => {
    setPhotoIsDragging(true);
    setPhotoTouchEnd(null);
    setPhotoTouchStart(e.targetTouches[0].clientX);
  };

  const handlePhotoTouchMove = (e: React.TouchEvent) => {
    if (!photoIsDragging) return;
    setPhotoTouchEnd(e.targetTouches[0].clientX);
  };

  const handlePhotoTouchEnd = () => {
    if (!photoTouchStart || !photoTouchEnd || !photoIsDragging) {
      setPhotoIsDragging(false);
      return;
    }

    const distance = photoTouchStart - photoTouchEnd;
    const isLeftSwipe = distance > 30;
    const isRightSwipe = distance < -30;

    if (isLeftSwipe) {
      scrollPhotoRight();
    } else if (isRightSwipe) {
      scrollPhotoLeft();
    }

    setPhotoIsDragging(false);
    setPhotoTouchStart(null);
    setPhotoTouchEnd(null);
  };

  const handlePhotoTouchCancel = () => {
    setPhotoIsDragging(false);
    setPhotoTouchStart(null);
    setPhotoTouchEnd(null);
  };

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
        className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
        <div className="mx-auto">
          <AnimatedSection>
            <div className="flex justify-between items-start mb-10 md:mx-[2.4%] mx-[3.4%]">
              <h2 className="font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                {sectionTitle}
              </h2>

              {(isPhotoScrollableLeft || isPhotoScrollableRight) && (
                <div className="flex gap-3">
                  <Button
                    onClick={scrollPhotoLeft}
                    disabled={!isPhotoScrollableLeft}
                    className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                      !isPhotoScrollableLeft
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    aria-label="Previous photos">
                    <ChevronLeft className="w-5 h-5 text-foreground" />
                  </Button>
                  <Button
                    onClick={scrollPhotoRight}
                    disabled={!isPhotoScrollableRight}
                    className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                      !isPhotoScrollableRight
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                    aria-label="Next photos">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </Button>
                </div>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative overflow-hidden mx-0 w-100">
              <div
                ref={photoScrollContainerRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 scroll-smooth select-none px-[2.4%]"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  scrollSnapType: "x mandatory",
                  WebkitOverflowScrolling: "touch",
                }}
                onTouchStart={handlePhotoTouchStart}
                onTouchMove={handlePhotoTouchMove}
                onTouchEnd={handlePhotoTouchEnd}
                onTouchCancel={handlePhotoTouchCancel}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setPhotoIsDragging(true);
                  setPhotoTouchStart(e.clientX);
                }}
                onMouseMove={(e) => {
                  if (!photoIsDragging) return;
                  e.preventDefault();
                  setPhotoTouchEnd(e.clientX);
                }}
                onMouseUp={() => {
                  if (
                    !photoTouchStart ||
                    !photoTouchEnd ||
                    !photoIsDragging
                  ) {
                    setPhotoIsDragging(false);
                    return;
                  }
                  const distance = photoTouchStart - photoTouchEnd;
                  const isLeftSwipe = distance > 50;
                  const isRightSwipe = distance < -50;

                  if (isLeftSwipe) {
                    scrollPhotoRight();
                  } else if (isRightSwipe) {
                    scrollPhotoLeft();
                  }

                  setPhotoIsDragging(false);
                  setPhotoTouchStart(null);
                  setPhotoTouchEnd(null);
                }}
                onMouseLeave={() => {
                  setPhotoIsDragging(false);
                  setPhotoTouchStart(null);
                  setPhotoTouchEnd(null);
                }}>
                {photos.map((photo, index) => {
                  const fullImageUrl = getMediaUrl(photo.imageUrl);
                  
                  return (
                    <div
                      key={index}
                      className="flex-shrink-0 w-[80vw] sm:w-[300px] md:w-[350px] lg:w-[380px] xl:w-[calc(33.333%-16px)] 2xl:w-[calc(33.333%-16px)] scroll-snap-align-start">
                      <div
                        className="relative group cursor-pointer transition-all duration-500 
                        h-[220px] sm:h-[250px] md:h-[280px]"
                        onClick={() => openLightbox(index)}
                        onMouseEnter={() => setHoveredPhotoCard(index)}
                        onMouseLeave={() => setHoveredPhotoCard(null)}
                        onTouchStart={(e) => e.stopPropagation()}>
                        <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                          {photo.imageUrl ? (
                            <Image
                              src={fullImageUrl}
                              alt={photo.title || `Photo ${index + 1}`}
                              fill
                              sizes="(max-width: 640px) 80vw, (max-width: 768px) 300px, (max-width: 1024px) 350px, 380px"
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              onError={(e) => {
                                console.error("Image error:", e);
                                console.error("Image URL:", fullImageUrl);
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <p className="text-gray-500">No image</p>
                            </div>
                          )}

                          {/* Hover overlay */}
                          <div 
                            className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
                              hoveredPhotoCard === index ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        </div>
                      </div>

                      {photo.title && (
                        <div className="px-2 mt-3">
                          <h3 className="text-black text-lg font-semibold tracking-wide">
                            {photo.title}
                          </h3>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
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
          <div className="absolute bottom-6 flex flex-wrap gap-3 justify-center text-white z-50 px-4">
            <button
              onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
              className="bg-white/20 px-4 py-2 rounded hover:bg-white/30 whitespace-nowrap">
              Zoom +
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(z - 0.2, 1))}
              className="bg-white/20 px-4 py-2 rounded hover:bg-white/30 whitespace-nowrap">
              Zoom –
            </button>
            <button
              onClick={handleShare}
              className="bg-white/20 px-4 py-2 rounded hover:bg-white/30 whitespace-nowrap">
              Share
            </button>
          </div>
        </div>
      )}
    </>
  );
}