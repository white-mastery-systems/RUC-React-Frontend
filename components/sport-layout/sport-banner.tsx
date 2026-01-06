"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  heading: string;
  subheading: string;
  desktopImage: string;
  mobileImage: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  tertiaryButtonText?: string;
  tertiaryButtonLink?: string;
}

interface SportHeroProps {
  slides: HeroSlide[];
  autoPlayInterval?: number; // in milliseconds, default 5000
}

export default function SportHero({
  slides,
  autoPlayInterval = 5000,
}: SportHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [animationKey, setAnimationKey] = useState(0); // Key to force re-animation

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  // Reset animation when slide changes
  useEffect(() => {
    setAnimationKey((prev) => prev + 1);
  }, [currentSlide]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length, autoPlayInterval]);

  // Navigation functions
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false); // Stop auto-play when manually navigating
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  // If no slides, show nothing
  if (!slides || slides.length === 0) {
    return null;
  }

  const currentSlideData = slides[currentSlide];
  const isSlider = slides.length > 1;

  return (
    <section
      id="hero"
      className="relative w-full h-[90vh] flex items-center justify-center text-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}>
            {/* Desktop Image */}
            <Image
              src={getMediaUrl(slide.desktopImage)}
              alt={slide.heading}
              fill
              className="hidden md:block object-cover"
              priority={index === 0}
            />

            {/* Mobile Image */}
            <Image
              src={getMediaUrl(slide.mobileImage) || getMediaUrl(slide.desktopImage)}
              alt={slide.heading}
              fill
              className="block md:hidden object-cover"
              priority={index === 0}
            />
          </div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>

      {/* Content - Key changes on slide change to trigger re-animation */}
      <div 
        key={animationKey} 
        className="relative z-20 space-t-6 md:space-y-8 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <AnimatedSection delay={0.2}>
          <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
            {currentSlideData.heading.split(" ").map((word, index) => (
              <span
                key={index}
                className={index % 2 === 0 ? "text-white" : "outline-text"}>
                {word}
              </span>
            ))}
          </h1>
        </AnimatedSection>

        {currentSlideData.subheading && (
          <AnimatedSection delay={0.4}>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6">
              {currentSlideData.subheading}
            </p>
          </AnimatedSection>
        )}

        {/* Buttons */}
        {(currentSlideData.primaryButtonText ||
          currentSlideData.secondaryButtonText ||
          currentSlideData.tertiaryButtonText) && (
          <AnimatedSection delay={0.6}>
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mb-4 px-2">
              {currentSlideData.primaryButtonText &&
                currentSlideData.primaryButtonLink && (
                  <Link href={currentSlideData.primaryButtonLink}>
                    <Button
                      variant="default"
                      className="font-montserrat font-bold px-4 sm:px-6 md:px-8 py-2.5 sm:py-2 md:py-3 text-sm md:text-base 
                      lg:text-lg shadow-lg transition-all duration-200 whitespace-nowrap">
                      {currentSlideData.primaryButtonText}
                    </Button>
                  </Link>
                )}

              {currentSlideData.secondaryButtonText &&
                currentSlideData.secondaryButtonLink && (
                  <Link href={currentSlideData.secondaryButtonLink}>
                    <Button
                      variant="white"
                      className="font-montserrat font-bold px-4 sm:px-6 md:px-8 py-2.5 sm:py-2 md:py-3 text-sm md:text-base 
                      lg:text-lg shadow-lg transition-all duration-200 whitespace-nowrap">
                      {currentSlideData.secondaryButtonText}
                    </Button>
                  </Link>
                )}

              {currentSlideData.tertiaryButtonText &&
                currentSlideData.tertiaryButtonLink && (
                  <Link href={currentSlideData.tertiaryButtonLink}>
                    <Button
                      variant="outline"
                      className="font-montserrat font-bold px-4 sm:px-6 md:px-8 py-2.5 sm:py-2 md:py-3 text-sm md:text-base 
                      lg:text-lg shadow-lg transition-all duration-200 bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-black whitespace-nowrap">
                      {currentSlideData.tertiaryButtonText}
                    </Button>
                  </Link>
                )}
            </div>
          </AnimatedSection>
        )}
      </div>

      {/* Slider Controls (only show if multiple slides) */}
      {isSlider && (
        <>
          {/* Previous/Next Arrows - COMMENTED OUT */}
          {/* 
          <button
            onClick={goToPrevious}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-200 group"
            aria-label="Previous slide">
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-200 group"
            aria-label="Next slide">
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </button>
          */}

          {/* Dot Indicators */}
          <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 md:gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? "w-8 md:w-12 h-2 md:h-3 bg-white"
                    : "w-2 md:w-3 h-2 md:h-3 bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}