"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface SportHeroProps {
  title: string;
  subtitle: string;
  bannerImage: string;
  showScheduleButton?: boolean;
  scheduleLink?: string;
}

export default function SportHero({
  title,
  subtitle,
  bannerImage,
  showScheduleButton = false,
  scheduleLink = "#",
}: SportHeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={bannerImage}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <AnimatedSection>
        <div className="relative z-10 space-t-6 md:space-y-8 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
          <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
            {title.split(' ').map((word, index) => (
              <span 
                key={index} 
                className={index % 2 === 0 ? "text-white" : "outline-text"}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6">
            {subtitle}
          </p>

          {showScheduleButton && (
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-4 mb-4">
              <Link href={scheduleLink}>
                <Button
                  variant="white"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base 
                  lg:text-lg shadow-lg transition-all duration-200">
                  View Schedule
                </Button>
              </Link>
            </div>
          )}
        </div>
      </AnimatedSection>
    </section>
  );
}