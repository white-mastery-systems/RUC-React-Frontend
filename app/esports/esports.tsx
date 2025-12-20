"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "../footer/page";
import Header from "../header/page";
import React, { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection/page";

export default function Esports() {
  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const targetDate = new Date("2025-10-07T00:00:00");

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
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
  }, []);
  return (
    <div className="flex flex-col min-h-[100dvh] theme-esports">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/47444.jpg"
              alt="Pickleball player in action on a court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <AnimatedSection>
            <div className="relative z-10 space-y-6 md:space-y-8 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
              <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
                <span className="text-white">Level </span>
                <span className="outline-text">Up</span>
                <span className="text-white">the Battle</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6">
                Two epic titles. Thousands of players. One ultimate champion.
              </p>
              <Link href="#">
                <Button
                  variant="default"
                  className="text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                  Registration Opens Soon
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </section>

        {/* Countdown Timer Strip */}
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-primary text-primary-foreground border-y border-primary/20">
          <AnimatedSection>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
                <Image
                  src="/images/esport-logo.png"
                  alt="RUC Logo"
                  width={500}
                  height={50}
                  className="h-20 md:h-28 w-auto opacity-90 flex md:order-2"
                />
                <div className="flex items-center gap-3 md:gap-4 md:order-1">
                  <div className="text-center lg:text-left text-white">
                    <h3 className="text-2xl md:text-lg lg:text-2xl xl:text-3xl font-anton">
                     ESPORTS 
                    </h3>
                    <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg">
                      Upcoming Tournament
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-3">
                  {["days", "hours", "minutes", "seconds"].map(
                    (unit, index) => (
                      <div
                        key={index}
                        className="text-center bg-white backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                        <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none">
                          {timeLeft[unit as keyof typeof timeLeft]}
                        </div>
                        <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize">
                          {unit}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* Tournaments Section */}
        <section
          id="tournaments"
          className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-stretch">
                <div
                    className="lg:col-span-3 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center
                    bg-[url('/images/esports-mobile.jpg')] md:bg-[url('/images/esports.jpg')]">
                  <div className="absolute inset-0 bg-black/50 z-0"></div>

                  <div className="relative z-10">
                    <p className="text-white font-montserrat font-semibold tracking-widest text-sm md:text-base">
                     October 7–15, 2025
                    </p>
                    <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white uppercase mt-2">
                    ESPORTS 
                    </h2>
                  </div>

                  <div className="relative z-10">
                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-2xl">
                      Witness electrifying BGMI and EA SPORTS FC™ 25 battles as
                      players clash for glory and the ultimate championship.
                      Feel the thrill and energy of the year’s biggest esports
                      event!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="#">
                        <Button
                          className="text-white bg-primary font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          Registration Opens Soon
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-2 bg-black rounded-2xl p-6 text-white border border-gray-800 space-y-5">
                  <h3 className="text-xl md:text-3xl font-anton uppercase border-b border-gray-700 pb-2">
                    Tournament Details
                  </h3>

                  <div className="bg-zinc-900 rounded-xl p-4 border border-gray-700">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Tournament Dates
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      {" "}
                      October 7–15, 2025
                    </p>
                  </div>

                  <div className="bg-zinc-900 rounded-xl p-4 border border-gray-700">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Tournament Location
                    </p>
                    <p className="text-gray-400 text-sm mt-1">Coimbatore</p>
                  </div>

                  <div className="bg-zinc-900 rounded-xl p-4 border border-gray-700">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Deadline for Registration
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      To be announced
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>


        {/* Live Channels Section */}
        <AnimatedSection>
          <section
            id="live-channels"
            className="relative w-full py-12 md:py-16 lg:py-28 xl:py-36 flex items-center justify-center text-center overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/2149350009.jpg"
                alt="Padel player in action"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-black/60"></div>
            </div>
            <div className="relative z-10 container px-4 md:px-6 lg:px-8">
              <h2 className="mb-5 font-anton text-center md:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
                Catch every epic esports moment live!
              </h2>
              <Link href="https://www.youtube.com/@RiseUpChampionship">
                <Button
                  variant="default"
                  className="text-white md:m-0 m-auto flex font-montserrat font-bold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200">
                  Subscribe Now
                </Button>
              </Link>
            </div>
          </section>
        </AnimatedSection>

         <section className="bg-white py-12 px-4">
  <AnimatedSection>
    <div className="bg-primary py-12 max-w-5xl mx-auto rounded-xl px-6 text-center">
    <h2 className="text-center font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
      Enter the RUC Esports
    </h2>
    <p className="text-base md:text-lg font-montserrat mb-6 max-w-2xl mx-auto">
      Join us in celebrating stories of passion, perseverance, and sport. Be part of the RUC Esports experience.
    </p>
   <Link href="/">
    <Button
      variant="white"
      className="text-primary font-montserrat font-bold px-8 md:px-12 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200 shadow-lg">
      Stay Tuned
    </Button>
  </Link>
    </div>
  </AnimatedSection>
</section>

      </main>
      <Footer />
    </div>
  );
}
