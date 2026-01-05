"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface HeroImage {
  desktopImage: string;
  mobileImage: string;
  heading: string;
  subheading: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  tertiaryButtonText?: string;
  tertiaryButtonLink?: string;
  rank: number;
  _id?: string;
}

interface HeroBannerProps {
  heroSlides: HeroImage[];
  isLoading?: boolean;
}

export default function HeroBanner({ heroSlides, isLoading = false }: HeroBannerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Helper function to get image URL with base path
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
    // If path already starts with http, return as is
    if (imagePath.startsWith("http")) return imagePath;
    // Add slash if not present
    const normalizedPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
    return `${baseUrl}${normalizedPath}`;
  };

  // Helper function to split heading into words
  const splitHeading = (heading: string) => {
    const words = heading.split(" ");
    if (words.length === 1) return [heading];
    if (words.length === 2) return words;

    const third = Math.ceil(words.length / 3);
    return [
      words.slice(0, third).join(" "),
      words.slice(third, third * 2).join(" "),
      words.slice(third * 2).join(" "),
    ].filter(Boolean);
  };

  // Hero slider auto-play
  useEffect(() => {
    if (heroSlides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroSlides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // Debug logging
  useEffect(() => {
    console.log("=== HERO BANNER DEBUG ===");
    console.log("Hero Slides:", heroSlides);
    console.log("Hero Slides Length:", heroSlides.length);
    console.log("Is Loading:", isLoading);
    console.log("Current Image Index:", currentImageIndex);
    if (heroSlides.length > 0) {
      console.log("Current Slide:", heroSlides[currentImageIndex]);
      console.log("Desktop Image:", getImageUrl(heroSlides[currentImageIndex]?.desktopImage));
      console.log("Mobile Image:", getImageUrl(heroSlides[currentImageIndex]?.mobileImage));
    }
    console.log("======================");
  }, [heroSlides, currentImageIndex, isLoading]);

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {isLoading ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white text-xl">Loading...</div>
        </div>
      ) : heroSlides.length > 0 ? (
        <>
          {heroSlides.map((slide, index) => {
            const desktopImageUrl = getImageUrl(slide.desktopImage);
            const mobileImageUrl = getImageUrl(slide.mobileImage);
            
            return (
              <div
                key={slide._id || index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImageIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* Mobile Image - Hidden on desktop */}
                <div 
                  className="absolute inset-0 bg-cover bg-center md:hidden"
                  style={{
                    backgroundImage: `url('${mobileImageUrl}')`,
                  }}
                />
                
                {/* Desktop Image - Hidden on mobile */}
                <div 
                  className="absolute inset-0 bg-cover bg-center hidden md:block"
                  style={{
                    backgroundImage: `url('${desktopImageUrl}')`,
                  }}
                />
              </div>
            );
          })}

          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <AnimatedSection key={`title-${currentImageIndex}`}>
              <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
                {splitHeading(heroSlides[currentImageIndex].heading).map(
                  (word, idx, arr) => (
                    <span
                      key={idx}
                      className={
                        idx === Math.floor(arr.length / 2)
                          ? "outline-text"
                          : "text-white"
                      }
                    >
                      {word}
                    </span>
                  )
                )}
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.2} key={`desc-${currentImageIndex}`}>
              <p className="text-base sm:text-lg md:text-xl lg:text-xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 py-5">
                {heroSlides[currentImageIndex].subheading}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4} key={`buttons-${currentImageIndex}`}>
              <div className="flex flex-row flex-nowrap gap-3 justify-center items-center px-2 overflow-x-auto">
                {heroSlides[currentImageIndex].primaryButtonText && (
                  <Link
                    href={heroSlides[currentImageIndex].primaryButtonLink || "#"}
                  >
                    <Button
                      size="lg"
                      className="bg-primary text-white font-semibold px-4 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-lg font-montserrat whitespace-nowrap"
                    >
                      {heroSlides[currentImageIndex].primaryButtonText}
                    </Button>
                  </Link>
                )}

                {heroSlides[currentImageIndex].secondaryButtonText && (
                  <Link
                    href={heroSlides[currentImageIndex].secondaryButtonLink || "#"}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-4 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-lg font-montserrat bg-transparent whitespace-nowrap"
                    >
                      {heroSlides[currentImageIndex].secondaryButtonText}
                    </Button>
                  </Link>
                )}

                {heroSlides[currentImageIndex].tertiaryButtonText && (
                  <Link
                    href={heroSlides[currentImageIndex].tertiaryButtonLink || "#"}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-4 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-lg font-montserrat bg-transparent whitespace-nowrap"
                    >
                      {heroSlides[currentImageIndex].tertiaryButtonText}
                    </Button>
                  </Link>
                )}
              </div>
            </AnimatedSection>
          </div>

          {heroSlides.length > 1 && (
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? "bg-white w-8"
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-anton mb-4">Welcome to RUC</h1>
            <p className="text-xl">No hero content available</p>
          </div>
        </div>
      )}
    </section>
  );
}