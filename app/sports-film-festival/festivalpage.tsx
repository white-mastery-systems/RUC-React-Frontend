"use client";

import Header from "../header/page";
import Footer from "../footer/page";
import AnimatedSection from "../components/AnimatedSection/page";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Building2, Edit, LocateIcon, Mail } from "lucide-react";

export default function SportsfilmFestival() {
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

  // Add state to track if countdown has elapsed
  const [isCountdownActive, setIsCountdownActive] = useState(true);

  useEffect(() => {
    const pickleballDate = new Date("2025-09-26T00:00:00");
    const filmFestivalDate = new Date("2025-09-03T00:00:00");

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
      const pickleballTime = calculateTimeLeft(pickleballDate);
      const filmFestivalTime = calculateTimeLeft(filmFestivalDate);
      
      setTimeLeftPickleball(pickleballTime);
      setTimeLeftFilmFestival(filmFestivalTime);

      // Check if film festival countdown has elapsed
      const now = new Date();
      if (filmFestivalDate.getTime() - now.getTime() <= 0) {
        setIsCountdownActive(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Header />

      {/* Banner */}
      <section
        className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/sports-film-festival.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection yOffset={40}>
            <h1 className="tracking-wider flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
              <span className="text-white">CELEBRATE </span>
              <span className="text-white">THE</span>
              <span className="outline-text">GAME </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection yOffset={40} delay={0.2}>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6 mt-2">
              From rising stars to legendary moments, feel the joy, pride, and
              power of sport through film
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Countdown Timer Strip - Only show if countdown is active */}
      {isCountdownActive && (
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20">
          <AnimatedSection yOffset={40} delay={0.3}>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
                <Image
                  src="/images/sff-logo.png"
                  alt="RUC Logo"
                  width={500}
                  height={50}
                  className="h-20 md:h-28 w-auto opacity-90 flex md:order-2"
                />
                <div className="flex items-center gap-3 md:gap-4  md:order-1">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl md:text-lg lg:text-3xl xl:text-4xl font-anton text-white">
                      SPORTS FILM FESTIVAL
                    </h3>
                    <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg text-white">
                      Upcoming Event
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-3">
                  {["days", "hours", "minutes", "seconds"].map((unit, index) => (
                    <div
                      key={index}
                      className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                      <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                        {
                          timeLeftFilmFestival[
                            unit as keyof typeof timeLeftFilmFestival
                          ]
                        }
                      </div>
                      <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                        {unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Welcome content */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-10">
          {/* Sponsors */}
          <section>
            <AnimatedSection yOffset={40}>
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
                SPORTS FILM FESTIVAL
              </h2>
            </AnimatedSection>
            <AnimatedSection yOffset={40} delay={0.2}>
              <div className="space-y-20">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="text-justify space-y-4">
                    <p className="text-black whitespace-pre-line text-base leading-relaxed">
                      The Rise Up Championship kicks off with the RUC Sports
                      Film Festival, a passionate gathering that will bring
                      together media, athletes and sponsors for a shared
                      celebration of sports and storytelling. Ahead of the
                      pickleball tournament to be held on Chennai's stunning
                      coastline, the film showcase will be a platform to bring
                      alive the spirit of the RUC Foundation.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>
        </div>
      </section>

      {/* movies */}
      <div className="container-fluid px-4 md:px-6 lg:px-8 py-10 bg-white">
        <AnimatedSection>
          <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/movies/irudhi-suttru-poster.jpg')",
              }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>

              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 10:00 AM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  ⁠Iruddhi Suttru
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/kanaa.webp')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 01:00 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Kanaa
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/creed.jpeg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 04:15 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  ⁠Creed 3
                </h2>
              </div>
            </div>

           <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/movies/karatekid-poster.jpg')",
              }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>

              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 10:00 AM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Karate Kid
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/lubber-pandhu-poster.jpg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 12:30 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Lubber Pandhu
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/f1-the-movie-poster.jpg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 3:30 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  F1 - The Movie
                </h2>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Sponsors Section */}
      <section className="bg-white pt-10 pb-20 px-4">
        <AnimatedSection>
        <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left lg:col-span-3">
              <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
               Sponsors
              </h2>
              <p className="text-base md:text-lg text-gray-600  max-w-md lg:max-w-none mx-auto lg:mx-0">
                 We are grateful for the support of our sponsors who make this event possible.
              </p>
            </div>
            <div className="lg:col-span-1 gap-3 md:gap-4">
              <div className="">
                <Image
                  src="/images/logos/sff-sponsor.jpeg"
                  alt="AGS Cinemas"
                  width={200}
                  height={100}
                  className="h-32 md:h-48 w-auto shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
      </section>

      {/* Map Section */}
      <div className="relative w-full bg-white">
        {/* Full Width Map (Black Theme) */}
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8162388431224!2d80.2449405!3d13.047366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526645665d6cbb%3A0x79e5d9aab84489a4!2sAGS%20Cinemas%20T%20Nagar!5e0!3m2!1sen!2sin!4v1755847237729!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{
              border: 0,
            }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>

        {/* Contact Box */}
        <div className="relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-6xl bg-white rounded-2xl shadow-xl">
          <div className=" rounded-2xl p-10">
            <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
              AGS Cinemas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
              {/* Address */}
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-black font-montserrat">
                  Location
                </h3>
                <p className="text-gray-600 mt-2 font-montserrat">
                  No. 24, 1, Gopathi Narayanaswami Chetty Rd,
                  <br />
                  opp.to barathidasan hospital, Lakshimi Colony,
                  <br />
                  T. Nagar, Chennai, Tamil Nadu 600017
                </p>
              </div>

              {/* Email */}
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-black font-montserrat">
                  Email Us
                </h3>
                <a
                  href="mailto:info@riseupchampionship.com"
                  className="text-gray-600 mt-2 hover:text-primary transition font-montserrat">
                  info@riseupchampionship.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AGS */}
      <AnimatedSection>
        <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left lg:col-span-3">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                AGS Cinemas
              </h2>
              <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                Proud partners who bring vision, strength, and support to our
                journey
              </p>
            </div>
            <div className="lg:col-span-1  gap-3 md:gap-4">
              <div className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300">
                <Image
                  src="/images/logos/ags-cinemas-white.png"
                  alt="AGS Cinemas"
                  width={150}
                  height={80}
                  className="h-12 md:h-32 w-auto object-contain transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <Footer />
    </>
  );
}