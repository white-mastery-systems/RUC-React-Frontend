"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface CTABandDetails {
  heading: string;
  subheading?: string;
  backgroundImage: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

interface EventCTABandProps {
  ctaData: CTABandDetails;
}

export default function EventCTABand({ ctaData }: EventCTABandProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  const backgroundImageUrl = getMediaUrl(ctaData.backgroundImage);

  return (
    <section
      id="cta-band"
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Background Image */}
      {backgroundImageUrl ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${backgroundImageUrl}')`,
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#101131]" />
      )}

      {/* Overlay - Darker for better text visibility */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 container px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto text-center">
            {/* Heading */}
            <h2 className="font-anton text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white uppercase mb-4 md:mb-6 leading-tight">
              {ctaData.heading}
            </h2>

            {/* Subheading */}
            {ctaData.subheading && (
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 mb-6 sm:mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed px-4">
                {ctaData.subheading}
              </p>
            )}

            {/* Buttons */}
            {(ctaData.primaryButtonText || ctaData.secondaryButtonText) && (
              <div className="flex flex-wrap gap-3 sm:gap-4 justify-center items-center px-4">
                {ctaData.primaryButtonText && (
                  <Link href={ctaData.primaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      className="bg-white text-primary font-semibold px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg lg:text-xl font-montserrat hover:bg-white/90 shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap">
                      {ctaData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {ctaData.secondaryButtonText && (
                  <Link href={ctaData.secondaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg lg:text-xl font-montserrat bg-transparent shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap">
                      {ctaData.secondaryButtonText}
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}