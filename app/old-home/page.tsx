"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Footer from "../footer/page";
import Header from "../header/page";
import React, { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import AnimatedSection from "../components/AnimatedSection/page";
import { Building2, Mail } from "lucide-react";

export default function HomePage() {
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
      logo: "/images/logos/ipa.png",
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

  const [timeLeftPickleball, setTimeLeftPickleball] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const [timeLeftFilmFestival, setTimeLeftFilmFestival] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });
  const [timeLeftEsports, setTimeLeftEsports] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const pickleballDate = new Date("2025-09-26T00:00:00");
    const filmFestivalDate = new Date("2025-09-26T00:00:00");
    const esportsDate = new Date("2025-10-07T00:00:00");

    const calculateTimeLeft = (targetDate: Date) => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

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

    const interval = setInterval(() => {
      setTimeLeftPickleball(calculateTimeLeft(pickleballDate));
      setTimeLeftFilmFestival(calculateTimeLeft(filmFestivalDate));
      setTimeLeftEsports(calculateTimeLeft(esportsDate));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
        {/* <MegaMenuHeader /> */}
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/hero-banner.jpg"
              alt="Pickleball player in action on a court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
          <AnimatedSection>
            <div className="relative z-10 space-y-4 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
              <h1 className="tracking-wider flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
                <span className="outline-text">RISE</span>
                <span className="text-white">UP</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-4">
                Because you are a champion
              </p>
              {/* <Link href="/register">
                <Button className="bg-primary hover:bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base shadow-lg transition-all duration-200">
                  Register Now
                </Button>
              </Link> */}
            </div>
          </AnimatedSection>
        </section>

        {/* Countdown Timer Strip */}
        {/* 
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20">
          <AnimatedSection>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="text-center lg:text-left">
                    <h3 className="text-base md:text-lg lg:text-3xl xl:text-4xl font-anton text-white">
                      PICKLEBALL BY THE BAY 2025
                    </h3>
                    <p className="font-montserrat opacity-90 text-sm md:text-base lg:text-lg text-white">
                      Upcoming Tournament
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
                  {["days", "hours", "minutes", "seconds"].map(
                    (unit, index) => (
                      <div
                        key={index}
                        className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                        <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                          {
                            timeLeftPickleball[
                              unit as keyof typeof timeLeftPickleball
                            ]
                          }
                        </div>
                        <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                          {unit}
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="flex items-center">
                <Link href="/register">
                <Button
                  variant="white"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base tracking-normal shadow-lg transition-all duration-200"
                >
                  Register Now
                </Button>
                </Link>
              </div>
              </div>
            </div>
          </AnimatedSection>
        </section> */}

        {/* Tournaments Section */}
        <section
          id="tournaments"
          className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                RISE UP CHAMPIONSHIP FOUNDATION
              </h2>

              <div className="max-w-4xl mx-auto px-5">
                <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black mb-8">
                  The Rise Up Championship (RUC) Foundation is a
                  first-of-its-kind sports foundation with proprietary event IPs
                  that fuse competitive sport with culture, entertainment, and
                  lifestyle. Our mission is to create a high-impact platform
                  that promotes both emerging and professional sports, discovers
                  and nurtures athletic talent, and builds an ecosystem that
                  celebrates sport as a way of life. RUC unites sports, content,
                  education, media, and fashion into a comprehensive,
                  youth-driven brand.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div className="container-fluid px-4 md:px-6 lg:px-8 md:pt-10">
            <AnimatedSection>
              <div className="grid lg:grid-cols-6 gap-6 md:gap-8 items-stretch">
                {/* sports film festival */}
                <div
                  className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/home.jpg')",
                  }}>
                  <div className="absolute inset-0 bg-black/50 z-0"></div>

                  <div className="relative z-10">
                    <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                      September 26-28, 2025
                    </p>
                    <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                      MUSIC FESTIVAL
                    </h2>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 my-5">
                      {["days", "hours", "minutes", "seconds"].map(
                        (unit, index) => (
                          <div
                            key={index}
                            className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[62px] border border-white/20">
                            <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                              {
                                timeLeftFilmFestival[
                                  unit as keyof typeof timeLeftFilmFestival
                                ]
                              }
                            </div>
                            <div className="md:text-xs text-[8px] font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                              {unit}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg leading-relaxed">
                      Feel the magic of music that inspires, connects, and captivates — live at the Music Festival.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="/music-festival">
                        <Button className="bg-primary hover:bg-primary  text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                          Know More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
                {/* pickleball */}
                <div
                  className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/ruc-1.jpg')" }}>
                  <div className="absolute inset-0 bg-black/50 z-0"></div>

                  <div className="relative z-10">
                    <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                      September 26-28, 2025
                    </p>
                    <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                      Pickleball By The Bay
                    </h2>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 my-5">
                      {["days", "hours", "minutes", "seconds"].map(
                        (unit, index) => (
                          <div
                            key={index}
                            className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[62px] border border-white/20">
                            <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                              {
                                timeLeftPickleball[
                                  unit as keyof typeof timeLeftPickleball
                                ]
                              }
                            </div>
                            <div className="md:text-xs text-[8px] font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                              {unit}
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg leading-relaxed">
                      Witness thrilling matches, roaring crowds, and non-stop
                      energy at India’s biggest pickleball celebration.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="/pickleball">
                        <Button className="bg-primary hover:bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                          Know More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
                {/* Esports */}
                <div
                  className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/esports-mobile.jpg')",
                  }}>
                  <div className="absolute inset-0 bg-black/50 z-0"></div>

                  <div className="relative z-10">
                    <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                      October 7–15, 2025
                    </p>
                    <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                      ESPORTS
                    </h2>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 my-5">
                      {["days", "hours", "minutes", "seconds"].map(
                        (unit, index) => (
                          <div
                            key={index}
                            className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[62px] border border-white/20">
                            <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                              {
                                timeLeftEsports[
                                  unit as keyof typeof timeLeftEsports
                                ]
                              }
                            </div>
                            <div className="md:text-xs text-[8px] font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                              {unit}
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg leading-relaxed">
                      Witness electrifying BGMI and EA SPORTS FC™ 25 battles as
                      players clash for the ultimate championship.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="/esports">
                        <Button className="bg-primary hover:bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                          Know More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Contact us section */}
        <section className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
         <div className="relative w-full bg-white">
      {/* Full Width Map (Black Theme) */}
      <div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d817.122374039445!2d80.2437663154856!3d13.04133910191233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52664e07c2c609%3A0x2406be8ea964acb8!2s14%2C%20Raman%20St%2C%20near%20ICICI%20Bank%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017!5e0!3m2!1sen!2sin!4v1755528968390!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{
            border: 0,
            // filter: "grayscale(100%) invert(92%) contrast(83%)",
          }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Contact Box */}
      <div className="relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-6xl bg-white rounded-2xl shadow-xl">
        <div className=" rounded-2xl p-10">
          <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
            RUC Sports and Life Foundation
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
            {/* Address */}
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-black font-montserrat">Location</h3>
              <p className="text-gray-600 mt-2 font-montserrat">
                New No. 29 (Old No. 14), Raman Street,
                <br />
                T. Nagar, Chennai - 600017,
                <br />
                Tamil Nadu, India
              </p>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-black font-montserrat">Email Us</h3>
              <a
                href="mailto:info@riseupchampionship.com"
                className="text-gray-600 mt-2 hover:text-primary transition font-montserrat"
              >
                info@riseupchampionship.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
          </AnimatedSection>
        </section>
      </main>
      <Footer />
    </div>
  );
}

