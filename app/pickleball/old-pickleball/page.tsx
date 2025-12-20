


"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import React, { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

export default function PickleballPage() {
  const [athletesCarouselApi, setAthletesCarouselApi] =
    React.useState<CarouselApi | null>(null);

  const partnerLogos = [
    {
      name: "IPA",
      logo: "/images/logos/base_logo_transparent_background.png",
      class: "filter invert brightness-0 h-12 md:h-24 "
    },
    {
      name: "P 1000",
      logo: "/images/logos/pwr-number-series.png",
      class: "h-12 md:h-24 "
    },
    {
      name: "PWR",
      logo: "/images/logos/pwr-white.png",
      class: "h-12 md:h-24 "
    },
    {
      name: "DUPR",
      logo: "/images/logos/dupr.png",
      class: "h-12 md:h-12 "
    },
    {
      name: "tnpa",
      logo: "/images/logos/tnpa.png",
      class: "h-12 md:h-24 "
    },
  ];

  const sponsorLogos = [
    {
      name: "Company3",
      logo: "/placeholder.svg?height=80&width=150&text=Company3",
    },
    {
      name: "Toronto District School Board",
      logo: "/placeholder.svg?height=80&width=150&text=Toronto+District+School+Board",
    },
    {
      name: "Flipp",
      logo: "/placeholder.svg?height=80&width=150&text=Flipp",
    },
    {
      name: "Dress For Success Toronto",
      logo: "/placeholder.svg?height=80&width=150&text=Dress+For+Success+Toronto",
    },
    {
      name: "ArcelorMittal",
      logo: "/placeholder.svg?height=80&width=150&text=ArcelorMittal",
    },
    {
      name: "Safeway",
      logo: "/placeholder.svg?height=80&width=150&text=Safeway",
    },
    {
      name: "Alberta Municipalities",
      logo: "/placeholder.svg?height=80&width=150&text=Alberta+Municipalities",
    },
    {
      name: "Albertsons",
      logo: "/placeholder.svg?height=80&width=150&text=Albertsons",
    },
  ];

  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const targetDate = new Date("2025-09-26T00:00:00");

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
    <div className="flex flex-col min-h-[100dvh] theme-pickleball">
      <Header />
      <main className="flex-1">
{/* Hero Section */}
<section
  id="hero"
  className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center text-center overflow-hidden">
  <div className="absolute inset-0 w-full h-full">
    <Image
      src="/images/jon-matthews-FVhXFRkLcpA-unsplash.jpg"
      alt="Pickleball player in action on a court"
      fill
      className="object-cover"
      priority
    />
    <div className="absolute inset-0 bg-black/50"></div>
  </div>
  <AnimatedSection>
    <div className="relative z-10 space-t-6 md:space-y-8 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
      <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
        <span className="text-white">Where</span>
        <span className="outline-text">Legends</span>
        <span className="text-white">Rise</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6">
        Step into the arena of high-stakes battles, electric crowds, and
        unforgettable moments of the pickleball tournament.
      </p>
      
      {/* Option 1: Flex container with responsive gap */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-4 mb-4">
        <Link href="/pickleball-registration">
          <Button
            variant="default"
            className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
            Register Now
          </Button>
        </Link>

        <Link href="https://in.bookmyshow.com/events/ruc-music-festival/ET00462572">
          <Button
            variant="outline"
            className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 border-[#e2e619] text-[#e2e619] hover:bg-[#e2e619] hover:text-[#1f1e0f]">
            Book Music Fest Now
          </Button>
        </Link>
      </div>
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
                  src="/images/ruc_pickleball.jpg"
                  alt="RUC Logo"
                  width={500}
                  height={50}
                  className="h-20 md:h-28 w-auto opacity-90 flex md:order-2"
                />
                <div className="flex items-center gap-3 md:gap-4 md:order-1">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl md:text-lg lg:text-2xl xl:text-3xl font-anton">
                      PICKLEBALL BY THE BAY 2025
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

                {/* <div className="flex items-center">
                  <Link href="/register">
                    <Button
                      variant="white"
                      className="font-montserrat text-white font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 bg-[#1d1c0f] hover:bg-[#1d1c0f]">
                      Register Now
                    </Button>
                  </Link>
                </div> */}
              </div>
            </div>
          </AnimatedSection>
        </section>

{/* Secondary Banner Section */}
        <section
          id="secondary-banner"
          className="w-full pt-12 md:pt-16 lg:pt-20 xl:pt-20 bg-white"
        >
          <AnimatedSection>
            <div className="container px-4 md:px-6 lg:px-8">
              <div
                className="relative w-full rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => window.open('https://in.bookmyshow.com/events/ruc-music-festival/ET00462572', '_blank')}
              >
                {/* Desktop Image */}
                <Image
                  src="/images/music_festival_banner_desktop.jpg" // Desktop version
                  alt="Music Festival Banner"
                  width={1200}
                  height={600}
                  className="hidden md:block w-full h-auto transition-transform duration-300 hover:scale-105"
                  priority
                />
                
                {/* Mobile Image */}
                <Image
                  src="/images/music_festival_banner_mobile.jpg" // Mobile version
                  alt="Music Festival Banner"
                  width={800}
                  height={600}
                  className="block md:hidden w-full h-auto transition-transform duration-300 hover:scale-105"
                  priority
                />
                
                <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300"></div>
              </div>
              
              {/* CTA Button */}
              <div className="flex justify-center mt-6 md:mt-8">
                <Button
                  onClick={() => window.open('https://in.bookmyshow.com/events/ruc-music-festival/ET00462572', '_blank')}
                  variant="default"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 hover:scale-105"
                >
                  Book Now
                </Button>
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
                  className="lg:col-span-3 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/performance.jpg')",
                  }}>
                  <div className="absolute inset-0 bg-black/50 z-0"></div>

                  <div className="relative z-10">
                    <p className="text-white font-montserrat font-semibold tracking-widest text-sm md:text-base">
                      SEPT 26–28, 2025
                    </p>
                    <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white uppercase mt-2">
                      Pickleball by the bay
                    </h2>
                  </div>

                  <div className="relative z-10">
                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                      Watch the fiercest pickleball battles unfold as champions
                      rise, rivalries ignite, and the crowd fuels the fire.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="/pickleball-registration">
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          Register Now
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
                      September 26th, 27th & 28th – 2025
                    </p>
                  </div>

                  <div className="bg-zinc-900 rounded-xl p-4 border border-gray-700">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Location
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      VGP Golden Beach Resort – Beach Lawn
                      <br />
                      No.5/159, East Coast Road, Injambakkam,
                      <br />
                      Chennai – 600 115, Tamil Nadu, India
                    </p>
                  </div>

                  <div className="bg-zinc-900 rounded-xl p-4 border border-gray-700">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Registration Deadline
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      September 10th 2025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* logos */}
                <div className="container p-10">
          {/* <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center"> */}
            {/* <div className="text-center lg:text-left">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                Partners
              </h2>
              <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                Meet the trusted brands and organizations that power our journey
              </p>
            </div> */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 md:gap-4">
              {partnerLogos.map((partner, index) => (
                <div
                  key={index}
                  className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    width={100}
                    height={80}
                    className={`${partner.class} w-auto object-contain`}
                  />
                </div>
              ))}
            </div>
          {/* </div> */}
        </div>

        {/* About Us Section */}
        <section
          id="about-us"
          className="relative w-full py-6 md:py-48 lg:py-48 xl:py-28 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2149434129.jpg-Pl5IGdae4lH1gbGuql6IiT1Fk3J2CG.jpeg"
              alt="Aerial view of pickleball court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-primary/70"></div>
          </div>
          <AnimatedSection>
            <div className="relative z-10 container px-4 md:px-6 lg:px-8 max-w-5xl mx-auto">
              <Card className="bg-primary-foreground backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
                <CardContent className="p-3 md:p-8 lg:p-12 py-12 text-center">
                  <div className="space-y-6 md:space-y-8 px-3">
                    <h2 className="font-anton text-white text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                      {/* HOW RUC WORKS */}
                      RISE UP CHAMPIONSHIP FOUNDATION
                    </h2>

                    <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
                      <p className="text-base font-montserrat text-white">
                        The Rise Up Championship (RUC) Foundation is a
                        first-of-its-kind sports platform that blends
                        competitive sport with culture, entertainment, and
                        lifestyle. RUC creates a vibrant stage where emerging
                        and professional athletes rise, talents are discovered,
                        and sport becomes a lifestyle. With original event IPs
                        and experiences across content, education, media, and
                        fashion, RUC brings together everything that defines
                        youth, energy, and impact under one bold, unified brand.
                      </p>
                    </div>

                    <div className="pt-2 md:pt-3 m-0">
                      <Link href="/">
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-8 md:px-12 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200 shadow-lg">
                          Get to know us
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
                src="/images/footerbg.jpg"
                alt="Padel player in action"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-black/60"></div>
            </div>
            <div className="relative z-10 container px-4 md:px-6 lg:px-8">
              <h2 className="mb-5 font-anton text-center md:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
                Stream the excitement live with us
              </h2>
              <Link href="https://www.youtube.com/@RiseUpChampionship">
                <Button
                  variant="default"
                  className="md:m-0 m-auto flex font-montserrat font-bold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200">
                  Subscribe Now
                </Button>
              </Link>
            </div>
          </section>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}

