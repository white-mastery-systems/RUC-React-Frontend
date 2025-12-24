"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
// import { getMediaUrl } from "@/utils/event-api";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface HeroSlide {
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
  _id: string;
}

interface EventBannerProps {
  slides: HeroSlide[];
  autoPlayInterval?: number; // in milliseconds, default 5000
}

export default function EventBanner({
  slides,
  autoPlayInterval = 5000,
}: EventBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isSingleSlide = slides.length === 1;

  // Auto-play functionality (only if multiple slides)
  useEffect(() => {
    if (isSingleSlide || slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [slides.length, autoPlayInterval, isSingleSlide]);

  if (!slides || slides.length === 0) {
    return (
      <section className="relative w-full h-[90vh] flex items-center justify-center bg-gray-900">
        <div className="text-white text-center">
          <h2 className="text-2xl font-anton">No Banner Available</h2>
        </div>
      </section>
    );
  }

  const currentSlideData = slides[currentSlide];

  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide._id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}>
          {/* Mobile Image */}
          <img
            src={process.env.NEXT_PUBLIC_IMAGE_BASE_URL + slide.mobileImage}
            alt={slide.heading}
            className="w-full h-full object-cover block md:hidden"
          />

          {/* Desktop Image */}
          <div
            className="hidden md:block absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${slide.desktopImage}')`,
            }}
          />
        </div>
      ))}

      {/* Overlay for better text visibility */}
      {(currentSlideData.heading || 
        currentSlideData.subheading || 
        currentSlideData.primaryButtonText ||
        currentSlideData.secondaryButtonText ||
        currentSlideData.tertiaryButtonText) && (
        <div className="absolute inset-0 bg-black/40" />
      )}

      {/* Content Overlay */}
      {(currentSlideData.heading || 
        currentSlideData.subheading || 
        currentSlideData.primaryButtonText ||
        currentSlideData.secondaryButtonText ||
        currentSlideData.tertiaryButtonText) && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center max-w-4xl mx-auto px-4">
            {/* Heading */}
            {currentSlideData.heading && (
              <AnimatedSection>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4">
                  {currentSlideData.heading}
                </h1>
              </AnimatedSection>
            )}

            {/* Subheading */}
            {currentSlideData.subheading && (
              <AnimatedSection delay={0.2}>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-3xl mx-auto px-4 mb-8">
                  {currentSlideData.subheading}
                </p>
              </AnimatedSection>
            )}

            {/* Buttons */}
            {(currentSlideData.primaryButtonText ||
              currentSlideData.secondaryButtonText ||
              currentSlideData.tertiaryButtonText) && (
                <AnimatedSection delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {currentSlideData.primaryButtonText && (
                  <Link href={currentSlideData.primaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      className="w-full md:w-auto bg-primary text-white font-semibold px-8 py-3 text-lg font-montserrat hover:bg-primary/90">
                      {currentSlideData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {currentSlideData.secondaryButtonText && (
                  <Link href={currentSlideData.secondaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                      {currentSlideData.secondaryButtonText}
                    </Button>
                  </Link>
                )}

                {currentSlideData.tertiaryButtonText && (
                  <Link href={currentSlideData.tertiaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                      {currentSlideData.tertiaryButtonText}
                    </Button>
                  </Link>
                )}
              </div>
            </AnimatedSection>
            )}
          </div>
        </div>
      )}

      {/* Pagination Dots (only show if multiple slides) */}
      {!isSingleSlide && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75 w-2"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}