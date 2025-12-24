"use client";

import Image from "next/image";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface SportStreamBannerProps {
  title: string;
  backgroundImage: string;
}

export default function SportStreamBanner({
  title,
  backgroundImage,
}: SportStreamBannerProps) {
  return (
    <AnimatedSection>
      <section
        id="live-channels"
        className="relative w-full py-12 md:py-16 lg:py-28 xl:py-36 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={backgroundImage}
            alt="Live streaming banner"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 container px-4 md:px-6 lg:px-8">
          <h2 className="mb-5 font-anton text-center md:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
            {title}
          </h2>
        </div>
      </section>
    </AnimatedSection>
  );
}