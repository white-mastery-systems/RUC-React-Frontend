"use client";

import React from "react";
import Image from "next/image";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface SponsorsDetails {
  heading: string;
  description?: string;
  logoUrl: string;
}

interface EventSponsorsProps {
  sponsorsData: SponsorsDetails;
}

export default function EventSponsors({ sponsorsData }: EventSponsorsProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  const logoUrl = getMediaUrl(sponsorsData.logoUrl);

  return (
    <section
      id="sponsors"
      className="w-full py-12 md:py-16 lg:py-28 px-4 md:px-6 lg:px-8 bg-gray-50">
      <div className="container">
        <AnimatedSection>
          <div className="text-center mb-10 md:mb-12">
            <h2 className="font-anton text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-black uppercase mb-4">
              {sponsorsData.heading}
            </h2>
            {sponsorsData.description && (
              <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
                {sponsorsData.description}
              </p>
            )}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex justify-center">
            {logoUrl ? (
              <div className="relative w-full max-w-md h-48 md:h-64">
                <Image
                  src={logoUrl}
                  alt={sponsorsData.heading}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ) : (
              <div className="w-full max-w-md h-48 md:h-64 flex items-center justify-center bg-gray-200 rounded-lg">
                <p className="text-gray-500">Sponsor logo not available</p>
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}