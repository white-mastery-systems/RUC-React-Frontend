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
      className="relative w-full py-20 md:py-28 lg:py-32 overflow-hidden">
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 container px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            {/* Heading */}
            <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase mb-4 md:mb-6">
              {ctaData.heading}
            </h2>

            {/* Subheading */}
            {ctaData.subheading && (
              <p className="text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto">
                {ctaData.subheading}
              </p>
            )}

            {/* Buttons */}
            {(ctaData.primaryButtonText || ctaData.secondaryButtonText) && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {ctaData.primaryButtonText && (
                  <Link href={ctaData.primaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      className="w-full md:w-auto bg-white text-primary font-semibold px-8 py-3 md:px-10 md:py-4 text-lg md:text-xl font-montserrat hover:bg-white/90 shadow-xl">
                      {ctaData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {ctaData.secondaryButtonText && (
                  <Link href={ctaData.secondaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 md:px-10 md:py-4 text-lg md:text-xl font-montserrat bg-transparent shadow-xl">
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