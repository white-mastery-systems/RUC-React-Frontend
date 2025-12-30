"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface SportCounterProps {
  eventName: string;
  eventSubtitle: string;
  targetDate: string; // ISO date string
  logoImage?: string;
  registerLink?: string;
  registerButtonText?: string;
}

export default function SportCounter({
  eventName,
  eventSubtitle,
  targetDate,
  logoImage,
  registerLink = "/register",
  registerButtonText = "Register Now",
}: SportCounterProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const [isCountdownActive, setIsCountdownActive] = useState(true);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  useEffect(() => {
    if (!targetDate) {
      setIsCountdownActive(false);
      return;
    }

    const target = new Date(targetDate);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        setIsCountdownActive(false);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  // Note: Counter will always show, even if event has passed
  // If you want to hide it after the event, uncomment the lines below:
  // if (!isCountdownActive) {
  //   return null;
  // }

  return (
    <section
      id="counter-section"
      className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-primary text-primary-foreground border-y border-primary/20">
      <AnimatedSection>
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
            {/* Logo */}
            {logoImage && (
              <div className="flex md:order-2">
                <Image
                  src={getMediaUrl(logoImage)}
                  alt="Event Logo"
                  width={500}
                  height={50}
                  className="h-20 md:h-28 w-auto opacity-90"
                />
              </div>
            )}

            {/* Event Info */}
            <div className="flex items-center gap-3 md:gap-4 md:order-1">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-lg lg:text-2xl xl:text-3xl font-anton uppercase">
                  {eventName}
                </h3>
                <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg">
                  {eventSubtitle}
                </p>
              </div>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-3">
              {["days", "hours", "minutes", "seconds"].map((unit, index) => (
                <div
                  key={index}
                  className="text-center bg-white backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-primary">
                    {timeLeft[unit as keyof typeof timeLeft]}
                  </div>
                  <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-primary">
                    {unit}
                  </div>
                </div>
              ))}
            </div>

            {/* Register Button */}
            {registerButtonText && registerLink && (
              <div className="flex items-center md:order-4">
                <Link href={registerLink}>
                  <Button
                    variant="white"
                    className="font-montserrat text-white font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 bg-[#1d1c0f] hover:bg-[#1d1c0f]">
                    {registerButtonText}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}