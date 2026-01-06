"use client";

import React from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface AboutDetails {
  title: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

interface EventAboutProps {
  aboutData: AboutDetails;
}

export default function EventAbout({ aboutData }: EventAboutProps) {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-10">
        <AnimatedSection yOffset={40}>
          <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
            {aboutData.title}
          </h2>
        </AnimatedSection>

        <AnimatedSection yOffset={40} delay={0.2}>
          <div className="space-y-6">
            <p className="text-black text-justify whitespace-pre-line text-base md:text-lg leading-relaxed">
              {aboutData.description}
            </p>

            {/* Buttons */}
            {(aboutData.primaryButtonText || aboutData.secondaryButtonText) && (
              <div className="flex flex-wrap gap-3 sm:gap-4 justify-center pt-6">
                {aboutData.primaryButtonText && (
                  <Link href={aboutData.primaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      className="bg-primary text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-lg font-montserrat hover:bg-primary/90 whitespace-nowrap">
                      {aboutData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {aboutData.secondaryButtonText && (
                  <Link href={aboutData.secondaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-lg font-montserrat whitespace-nowrap">
                      {aboutData.secondaryButtonText}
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