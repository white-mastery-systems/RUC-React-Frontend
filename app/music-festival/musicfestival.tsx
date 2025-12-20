"use client";

import Header from "../header/page";
import Footer from "../footer/page";
import AnimatedSection from "../components/AnimatedSection/page";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Building2, Mail } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function MusicFestival() {
  const [timeLeftPickleball, setTimeLeftPickleball] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const [timeLeftMusicFestival, setTimeLeftMusicFestival] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const videos = [
    {
      title: "Tournament Highlights: Day 1",
      description: "Exclusive interviews with the leading athletes.",
      videoUrl: "/videos/pickleball/day1-highlight-2.mp4",
    },
    {
      title: "Tournament Highlights: Day 2",
      description: "Relive the thrilling moments of the championship final.",
      videoUrl: "/videos/pickleball/day2-highlight-1.mp4",
    },
    {
      title: "Tournament Highlights: Day 2",
      description: "See how our athletes prepare for the intense competition.",
      videoUrl: "/videos/pickleball/day2-highlight-2.mp4",
    },
    {
      title: "Tournament Highlights: Day 3",
      description: "A look at what goes into organizing a world-class event.",
      videoUrl: "/videos/pickleball/day3.mp4",
    },
  ];

  const galleryImages = [
    {
      title: "Opening Ceremony",
      description: "The grand opening ceremony of Pickleball by the Bay 2025",
      imageUrl: "/gallery/music-festival/1.jpg",
    },
    {
      title: "Championship Match",
      description: "Intense moments from the championship final",
      imageUrl: "/gallery/music-festival/2.jpg",
    },
    {
      title: "Victory Celebration",
      description: "Winners celebrating their incredible achievement",
      imageUrl: "/gallery/music-festival/3.jpg",
    },
    {
      title: "Player Action Shot",
      description: "Dynamic action from the court",
      imageUrl: "/gallery/music-festival/4.jpg",
    },
    {
      title: "Team Spirit",
      description: "Teams showing their unity and sportsmanship",
      imageUrl: "/gallery/music-festival/5.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/6.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/7.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/8.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/9.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/10.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/11.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/12.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/13.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/14.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/15.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/16.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/17.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/18.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/19.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/20.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/21.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/22.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/23.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/24.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/25.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/26.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/27.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/28.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/29.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/30.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/31.jpg",
    },
    {
      title: "Venue Overview",
      description: "Beautiful view of VGP Golden Beach Resort",
      imageUrl: "/gallery/music-festival/32.jpg",
    },
  ];

  const [isCountdownActive, setIsCountdownActive] = useState(true);
  const [videosCarouselApi, setVideosCarouselApi] =
    React.useState<CarouselApi | null>(null);
  const [galleryCarouselApi, setGalleryCarouselApi] =
    React.useState<CarouselApi | null>(null);
  const [expandedImageIndex] = useState<number | null>(null);

  // Add state for tracking if carousels can scroll
  const [canScrollPrev, setCanScrollPrev] = React.useState({
    videos: false,
    gallery: false,
  });
  const [canScrollNext, setCanScrollNext] = React.useState({
    videos: false,
    gallery: false,
  });

  // Update scroll states for Videos carousel
  React.useEffect(() => {
    if (!videosCarouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev((prev) => ({
        ...prev,
        videos: videosCarouselApi.canScrollPrev(),
      }));
      setCanScrollNext((prev) => ({
        ...prev,
        videos: videosCarouselApi.canScrollNext(),
      }));
    };

    updateScrollState();
    videosCarouselApi.on("select", updateScrollState);
    videosCarouselApi.on("reInit", updateScrollState);

    return () => {
      videosCarouselApi.off("select", updateScrollState);
      videosCarouselApi.off("reInit", updateScrollState);
    };
  }, [videosCarouselApi]);

  // Update scroll states for Gallery carousel
  React.useEffect(() => {
    if (!galleryCarouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev((prev) => ({
        ...prev,
        gallery: galleryCarouselApi.canScrollPrev(),
      }));
      setCanScrollNext((prev) => ({
        ...prev,
        gallery: galleryCarouselApi.canScrollNext(),
      }));
    };

    updateScrollState();
    galleryCarouselApi.on("select", updateScrollState);
    galleryCarouselApi.on("reInit", updateScrollState);

    return () => {
      galleryCarouselApi.off("select", updateScrollState);
      galleryCarouselApi.off("reInit", updateScrollState);
    };
  }, [galleryCarouselApi]);

  useEffect(() => {
    const pickleballDate = new Date("2025-09-26T00:00:00");
    const musicFestivalDate = new Date("2025-09-26T00:00:00");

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
      const musicFestivalTime = calculateTimeLeft(musicFestivalDate);

      setTimeLeftPickleball(pickleballTime);
      setTimeLeftMusicFestival(musicFestivalTime);

      const now = new Date();
      if (musicFestivalDate.getTime() - now.getTime() <= 0) {
        setIsCountdownActive(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  const openLightbox = (index: number) => {
    setLightboxOpen(true);
    setCurrentIndex(index);
    setZoom(1);
  };

  const closeLightbox = () => setLightboxOpen(false);
  const nextImage = () =>
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );

  const handleShare = () => {
    const imageUrl = galleryImages[currentIndex].imageUrl;
    if (navigator.share) {
      navigator.share({ title: "Photo", url: imageUrl });
    } else {
      navigator.clipboard.writeText(imageUrl);
      alert("Image link copied to clipboard!");
    }
  };

  const titleSponsor = {
    name: "Cheers Music",
    logo: "/images/sponsor/title/cheers_music.png",
  };

  const associateSponsors = [
    { name: "AWIPL", logo: "/images/sponsor/associate/awipl.png" },
    { name: "DRA", logo: "/images/sponsor/associate/dra.png" },
    { name: "Harrier EV", logo: "/images/sponsor/associate/harrier.png" },
    { name: "Linde", logo: "/images/sponsor/associate/linde.png" },
    { name: "Mudra", logo: "/images/sponsor/associate/mudra.png" },
    { name: "SBI", logo: "/images/sponsor/associate/sbi.png" },
  ];

  const partnerCategories = [
    {
      title: "Venue Partner",
      partners: [{ name: "VGP", logo: "/images/partner/venue/vgp.png" }],
    },
    {
      title: "Ticketing Partner",
      partners: [
        { name: "AWIPL", logo: "/images/partner/ticketing/bookmyshow.png" },
      ],
    },
  ];

  return (
    <>
      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <Header />

      {/* Banner */}
      <section className="relative w-full md:h-[600px] lg:h-[600px] flex items-center justify-center">
        <img
          src="/images/day3_vertical_option2.jpg"
          alt="Music Festival Banner"
          className="w-full h-auto block md:hidden"
        />

        <div
          className="absolute inset-0 bg-cover bg-center hidden md:block"
          style={{ backgroundImage: "url('/images/day3_banner.jpg')" }}
        />
        {/* <div className="absolute inset-0 bg-black bg-opacity-50" /> */}
      </section>

      {/* Countdown Timer Strip */}
      {isCountdownActive && (
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20">
          <AnimatedSection yOffset={40} delay={0.3}>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
                <div className="flex items-center gap-3 md:gap-4  md:order-1">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl md:text-lg lg:text-3xl xl:text-4xl font-anton text-white">
                      MUSIC FESTIVAL
                    </h3>
                    <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg text-white">
                      Upcoming Event
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-3">
                  {["days", "hours", "minutes", "seconds"].map(
                    (unit, index) => (
                      <div
                        key={index}
                        className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                        <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                          {
                            timeLeftMusicFestival[
                              unit as keyof typeof timeLeftMusicFestival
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
              </div>
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Welcome content */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-10">
          <section>
            <AnimatedSection yOffset={40}>
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
                MUSIC FESTIVAL
              </h2>
            </AnimatedSection>
            <AnimatedSection yOffset={40} delay={0.2}>
              <div className="space-y-20">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="text-justify space-y-4">
                    <p className="text-black whitespace-pre-line text-base leading-relaxed">
                      Get ready for a spectacular three-day musical event as the
                      RUC Music Festival comes to VGP Golden Beach, Chennai.
                      Join us for an unforgettable experience from September
                      26-28, 2025, at the stunning VGP Golden Beach Resort.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>
        </div>
      </section>

      {/* Performers/Artists */}
      <div className="container-fluid px-4 md:px-6 lg:px-8 pb-12 md:pb-16 lg:pb-28 bg-white">
        <AnimatedSection>
          <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6 md:gap-6 items-stretch">
            <div
              className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-end min-h-[400px] md:min-h-[450px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/day1_vertical.jpg')",
              }}>
              {/* Gradient overlay: bottom black → top transparent */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
                }}></div>

              {/* Content at bottom */}
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  26 September 2025 - 9:30 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-3xl text-white uppercase mt-2">
                  RUC Music Festival - Day 1
                </h2>
              </div>
            </div>

            <div
              className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-end min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/day2_vertical.jpg')" }}>
              {/* Gradient overlay: bottom black → top transparent */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
                }}></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  27 September 2025 - 07:00 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-3xl text-white uppercase mt-2">
                  RUC Music Festival - Day 2
                </h2>
              </div>
            </div>

            <div
              className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-end min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/day3_vertical.jpg')" }}>
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
                }}></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  28 September 2025 - 06:00 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-3xl text-white uppercase mt-2">
                  RUC Music Festival - Day 3
                </h2>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Sponsors Section */}
      {/* <section className="bg-white pt-10 pb-20 px-4">
        <AnimatedSection>
          <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
            <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
              <div className="text-center lg:text-left lg:col-span-3">
                <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                  Ticketing Partner
                </h2>
                <p className="text-base md:text-lg text-gray-600  max-w-md lg:max-w-none mx-auto lg:mx-0">
                  We are thankful to our ticketing partner for making this musical celebration seamless and accessible to everyone.
                </p>
              </div>
              <div className="lg:col-span-1 gap-3 md:gap-4 flex justify-center lg:justify-start">
                <div className="">
                  <Image
                    src="/images/bookmyshow-logo.png"
                    alt="Music Festival Sponsor"
                    width={200}
                    height={100}
                    className="h-32 md:h-48 w-auto shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section> */}

      {/* Videos Section */}
      <section id="videos" className="w-full pb-12 md:pb-16 lg:pb-28 bg-white">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-black  text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Latest Videos
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => videosCarouselApi?.scrollPrev()}
                  disabled={!canScrollPrev.videos}
                  className="h-8 w-8 rounded-full border border-border/30 text-black 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => videosCarouselApi?.scrollNext()}
                  disabled={!canScrollNext.videos}
                  className="h-8 w-8 rounded-full border border-border/30 text-black hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setVideosCarouselApi}
            className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {videos.map((video, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    index === videos.length - 1
                      ? "pr-2 md:pr-4 pl-2 md:pl-4"
                      : "pl-2 md:pl-4"
                  } basis-[80%] sm:basis-1/2 lg:basis-1/3 flex`}>
                  <Card className="group bg-black/80 backdrop-blur-md border border-white/20 text-card-foreground rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div className="relative aspect-video overflow-hidden bg-gray-900">
                      <video
                        src={video.videoUrl}
                        className="w-full h-full object-cover"
                        controls
                        preload="metadata"
                        controlsList="nodownload"
                      />
                    </div>
                    <CardHeader className="pb-2 md:pb-3 px-4 md:px-6 pt-2 md:pt-3">
                      <CardTitle className="text-md md:text-lg font-montserrat">
                        {video.title}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section id="gallery" className="w-full pb-12 md:pb-16 lg:pb-28 bg-white">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Photo Gallery
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => galleryCarouselApi?.scrollPrev()}
                  disabled={!canScrollPrev.gallery}
                  className="h-8 w-8 rounded-full border border-border/30 text-black 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => galleryCarouselApi?.scrollNext()}
                  disabled={!canScrollNext.gallery}
                  className="h-8 w-8 rounded-full border border-border/30 text-black hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setGalleryCarouselApi}
            className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {galleryImages.map((image, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    expandedImageIndex === index
                      ? "basis-full"
                      : "basis-[80%] sm:basis-1/2 lg:basis-1/3"
                  } ${
                    index === galleryImages.length - 1
                      ? "pr-2 md:pr-4 pl-2 md:pl-4"
                      : "pl-2 md:pl-4"
                  } flex transition-all duration-300`}>
                  <Card className="group bg-white border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div
                      className={`relative overflow-hidden cursor-pointer w-full ${
                        expandedImageIndex === index
                          ? "aspect-[16/10]"
                          : "aspect-video"
                      }`}>
                      <Image
                        src={image.imageUrl}
                        alt={image.title}
                        fill
                        onClick={() => openLightbox(index)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {lightboxOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300">
              ✕
            </button>

            {/* Prev Button */}
            <button
              onClick={prevImage}
              className="absolute left-4 text-white text-3xl hover:text-gray-300 select-none">
              ‹
            </button>

            {/* Image with Zoom */}
            <div className="relative max-w-6xl max-h-[80vh] overflow-hidden flex items-center justify-center">
              <img
                src={galleryImages[currentIndex].imageUrl}
                alt={galleryImages[currentIndex].title}
                style={{ transform: `scale(${zoom})` }}
                className="object-contain max-h-[80vh] transition-transform duration-200"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-4 text-white text-3xl hover:text-gray-300 select-none">
              ›
            </button>

            {/* Controls */}
            <div className="absolute bottom-6 flex gap-6 text-white">
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Zoom +
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.2, 1))}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Zoom –
              </button>
              <button
                onClick={handleShare}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Share
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Partners & Sponsors Section */}
      <section
        id="partners-sponsors"
        className="w-full py-12 md:py-16 lg:py-28  px-4 md:px-6 lg:px-8">
        <div className="container">
          <div className="">
            <h3 className="font-anton text-2xl md:text-3xl text-foreground mb-6 md:mb-8 text-center">
              Title Sponsor
            </h3>
            <div className="flex justify-center">
              <div className="flex items-center justify-center p-4 bg-white rounded-xl border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-300 min-w-[120px] md:min-w-[150px]  max-w-md hover:scale-105">
                <Image
                  src={titleSponsor.logo || "/placeholder.svg"}
                  alt={titleSponsor.name}
                  width={400}
                  height={200}
                  className="h-28 md:h-32 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <hr className="border-white/10 my-10 md:my-12" />

          <div>
            <h3 className="font-anton text-2xl md:text-3xl text-foreground mb-6 md:mb-8 text-center">
              Associate Sponsors
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 max-w-6xl mx-auto">
              {associateSponsors.map((sponsor, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center p-2 bg-white rounded-lg border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 min-w-[120px] md:min-w-[140px] flex-shrink-0">
                  <Image
                    src={sponsor.logo || "/placeholder.svg"}
                    alt={sponsor.name}
                    width={200}
                    height={120}
                    className="h-20 md:h-18 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-white/10 my-10 md:my-12" />

        <div className="container px-4 md:px-6 lg:px-8 mt-10 md:mt-12">
          {partnerCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div
                className={`mb-6 md:mb-8 last:mb-0 ${
                  category.partners.length <= 3
                    ? "grid grid-cols-2 items-center justify-center"
                    : ""
                }`}>
                <h3 className="font-anton text-xl md:text-2xl text-foreground mb-6 md:mb-8 text-center">
                  {category.title}
                </h3>
                <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 max-w-6xl mx-auto">
                  {category.partners.map((partner, index) => (
                    <div
                      key={index}
                      className="flex justify-center items-center p-2 bg-white rounded-lg border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 min-w-[120px] md:min-w-[140px] flex-shrink-0">
                      <Image
                        src={partner.logo || "/placeholder.svg"}
                        alt={partner.name}
                        width={150}
                        height={80}
                        className="h-16 md:h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
              {categoryIndex !== partnerCategories.length - 1 && (
                <hr className="border-white/10 my-10 md:my-12" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Map Section */}
      <div className="relative w-full bg-white pt-12 md:pt-16 lg:pt-28 bg-primary">
        <div className="container rounded-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.889118608983!2d80.25228787454573!3d12.91484751612105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c9635a8c361%3A0x36c70e5ce54c8329!2sVGP%20Golden%20Beach%20Resort!5e0!3m2!1sen!2sin!4v1757950429941!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ borderRadius: "10px" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>

        <div className="relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-6xl bg-white rounded-2xl shadow-xl">
          <div className=" rounded-2xl p-10">
            <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
              Festival Venue
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-black font-montserrat">
                  Location
                </h3>
                <p className="text-gray-600 mt-2 font-montserrat">
                  VGP Golden Beach Resort Ltd
                  <br />
                  No 5/159, SH 49, ECR Injambakkam,
                  <br />
                  Chennai Tamil Nadu - 600115.
                </p>
              </div>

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

      {/* Venue Partner */}
      {/* <AnimatedSection>
        <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left lg:col-span-3">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                Venue Partner
              </h2>
              <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                Proud partners who provide the perfect stage for our
                musical celebration
              </p>
            </div>
            <div className="lg:col-span-1  gap-3 md:gap-4">
              <div className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300">
                <Image
                  src="/images/vgp-logo.jpg"
                  alt="Phoenix MarketCity"
                  width={150}
                  height={80}
                  className="h-32 md:h-32 w-auto object-contain transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection> */}

      <Footer />
    </>
  );
}
