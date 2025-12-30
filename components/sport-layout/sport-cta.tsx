"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface CTABandData {
  heading: string;
  subheading?: string;
  backgroundImage?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

interface SportCTABandProps {
  ctaData: CTABandData;
}

export default function SportCTABand({ ctaData }: SportCTABandProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  const backgroundImageUrl = ctaData.backgroundImage
    ? getMediaUrl(ctaData.backgroundImage)
    : "";

  return (
    <section
      id="cta-band"
      className="relative w-full min-h-[300px] md:min-h-[400px] flex items-center overflow-hidden">
      {/* Background Image or Gradient */}
      {backgroundImageUrl ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${backgroundImageUrl}')` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>
      ) : (
        <div className="absolute inset-0 bg-primary">
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
        </div>
      )}

      {/* Content - Left Aligned */}
      <div className="container px-4 md:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="max-w-3xl">
            <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 md:mb-6 leading-tight">
              {ctaData.heading}
            </h2>

            {ctaData.subheading && (
              <p className="text-base md:text-lg lg:text-xl font-montserrat text-white/90 mb-6 md:mb-8">
                {ctaData.subheading}
              </p>
            )}

            {/* Buttons - Only show if at least one button exists */}
            {(ctaData.primaryButtonText || ctaData.secondaryButtonText) && (
              <div className="flex flex-col sm:flex-row gap-4">
                {ctaData.primaryButtonText && ctaData.primaryButtonLink && (
                  <Link href={ctaData.primaryButtonLink}>
                    <Button
                      variant="white"
                      className="font-montserrat font-bold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base 
                      lg:text-lg shadow-lg transition-all duration-200 hover:scale-105">
                      {ctaData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {ctaData.secondaryButtonText && ctaData.secondaryButtonLink && (
                  <Link href={ctaData.secondaryButtonLink}>
                    <Button
                      variant="outline"
                      className="font-montserrat font-bold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base 
                      lg:text-lg shadow-lg transition-all duration-200 bg-white/10 backdrop-blur-sm 
                      text-white border-white hover:bg-white hover:text-primary">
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