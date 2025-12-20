"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { aboutSection } from "@/utils/home-api";

interface AboutSectionProps {
  aboutSectionData: aboutSection | null;
}

export default function AboutSection({ aboutSectionData }: AboutSectionProps) {
  // Helper function to get image URL with base path
  const getImageUrl = (imagePath: string) => {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
    return imagePath.startsWith("http") ? imagePath : `${baseUrl}/${imagePath}`;
  };

  const renderAboutHeading = () => {
    if (!aboutSectionData) return null;
    const desc = aboutSectionData.description || "";
    const words = desc.split(" ");

    // Split description into 3 segments
    const totalSegments = 3;
    const perSegment = Math.ceil(words.length / totalSegments);

    const parts = [
      words.slice(0, perSegment).join(" "),
      words.slice(perSegment, perSegment * 2).join(" "),
      words.slice(perSegment * 2).join(" "),
    ];

    return (
      <>
        {parts[0]}{" "}
        {aboutSectionData.images?.[0] && (
          <span className="relative inline-block">
            <img
              src={getImageUrl(aboutSectionData.images[0].imageUrl)}
              alt={aboutSectionData.images[0].imageName}
              className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-full object-cover align-middle"
            />
          </span>
        )}{" "}
        {parts[1]}{" "}
        {aboutSectionData.images?.[1] && (
          <span className="relative inline-block">
            <img
              src={getImageUrl(aboutSectionData.images[1].imageUrl)}
              alt={aboutSectionData.images[1].imageName}
              className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-3xl object-cover align-middle"
            />
          </span>
        )}{" "}
        {parts[2]}
      </>
    );
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
      <AnimatedSection>
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-block mb-8"></div>

          <div className="relative mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black font-anton font-medium leading-normal md:!leading-[78px]">
              {renderAboutHeading()}
            </h2>
          </div>

          <Link href={aboutSectionData?.primaryButtonLink || "#"}>
            <Button
              size="lg"
              className="bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
              {aboutSectionData?.primaryButtonText || "Learn More"}
            </Button>
          </Link>
        </div>
      </AnimatedSection>
    </section>
  );
}