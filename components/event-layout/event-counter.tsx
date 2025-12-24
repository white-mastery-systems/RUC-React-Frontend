"use client";

import React, { useEffect, useState } from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CounterDetails {
  heading: string;
  subHeading?: string;
  startDate: string;
  endDate: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

interface EventCounterProps {
  counterData: CounterDetails;
}

export default function EventCounter({ counterData }: EventCounterProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const targetDate = new Date(counterData.startDate);

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      // If event has passed, show zeros
      if (difference <= 0) {
        return { days: "00", hours: "00", minutes: "00", seconds: "00" };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      return {
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [counterData.startDate]);

  // ALWAYS RENDER - no isActive check
  return (
    <section
      id="counter-section"
      className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20">
      <AnimatedSection yOffset={40} delay={0.3}>
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
            {/* Event Info */}
            <div className="flex items-center gap-3 md:gap-4 md:order-1">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-lg lg:text-3xl xl:text-4xl font-anton text-white uppercase">
                  {counterData.heading}
                </h3>
                {counterData.subHeading && (
                  <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg text-white">
                    {counterData.subHeading}
                  </p>
                )}
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-2">
              {["days", "hours", "minutes", "seconds"].map((unit, index) => (
                <div
                  key={index}
                  className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                    {timeLeft[unit as keyof typeof timeLeft]}
                  </div>
                  <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                    {unit}
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            {(counterData.primaryButtonText || counterData.secondaryButtonText) && (
              <div className="flex items-center gap-3 md:order-3">
                {counterData.primaryButtonText && (
                  <Link href={counterData.primaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      className="bg-white text-primary font-semibold px-6 py-2 md:px-8 md:py-3 text-base md:text-lg font-montserrat hover:bg-white/90">
                      {counterData.primaryButtonText}
                    </Button>
                  </Link>
                )}

                {counterData.secondaryButtonText && (
                  <Link href={counterData.secondaryButtonLink || "#"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-6 py-2 md:px-8 md:py-3 text-base md:text-lg font-montserrat bg-transparent">
                      {counterData.secondaryButtonText}
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}