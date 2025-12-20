"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import React, { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi, } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Download, PlayCircle, } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import {
  getTournamentDetails,
  getTournamentPlayers,
  type TournamentDetails,
  type PlayerDetails,
  type FormatWithPlayers
} from "@/utils/details-services";


export default function PickleballPage() {
  const [athletesCarouselApi, setAthletesCarouselApi] = React.useState<CarouselApi | null>(null);
  const [videosCarouselApi, setVideosCarouselApi] =  React.useState<CarouselApi | null>(null);
  const [scheduleCarouselApi, setScheduleCarouselApi] = React.useState<CarouselApi | null>(null);
  const [activeAthleteTab, setActiveAthleteTab] = React.useState("");
  const [activeScheduleTab, setActiveScheduleTab] = React.useState("all");
  const [tournamentDetails, setTournamentDetails] = useState<TournamentDetails | null>(null);
  const [tournamentPlayers, setTournamentPlayers] = useState<FormatWithPlayers[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [galleryCarouselApi, setGalleryCarouselApi] = React.useState<CarouselApi | null>(null);
  const [expandedImageIndex, setExpandedImageIndex] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
const [currentIndex, setCurrentIndex] = useState(0);
const [zoom, setZoom] = useState(1);

const openLightbox = (index: number) => {
  setCurrentIndex(index);
  setLightboxOpen(true);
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


  // Add state for tracking if carousels can scroll
  const [canScrollPrev, setCanScrollPrev] = React.useState({
    athletes: false,
    videos: false,
    gallery: false,
  });
  const [canScrollNext, setCanScrollNext] = React.useState({
    athletes: false,
    videos: false,
    gallery: false,
  });

  // Update scroll states for Athletes carousel
  React.useEffect(() => {
    if (!athletesCarouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev(prev => ({ ...prev, athletes: athletesCarouselApi.canScrollPrev() }));
      setCanScrollNext(prev => ({ ...prev, athletes: athletesCarouselApi.canScrollNext() }));
    };

    updateScrollState();
    athletesCarouselApi.on('select', updateScrollState);
    athletesCarouselApi.on('reInit', updateScrollState);

    return () => {
      athletesCarouselApi.off('select', updateScrollState);
      athletesCarouselApi.off('reInit', updateScrollState);
    };
  }, [athletesCarouselApi]);

  // Update scroll states for Videos carousel
  React.useEffect(() => {
    if (!videosCarouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev(prev => ({ ...prev, videos: videosCarouselApi.canScrollPrev() }));
      setCanScrollNext(prev => ({ ...prev, videos: videosCarouselApi.canScrollNext() }));
    };

    updateScrollState();
    videosCarouselApi.on('select', updateScrollState);
    videosCarouselApi.on('reInit', updateScrollState);

    return () => {
      videosCarouselApi.off('select', updateScrollState);
      videosCarouselApi.off('reInit', updateScrollState);
    };
  }, [videosCarouselApi]);

  // Update scroll states for Gallery carousel
  React.useEffect(() => {
    if (!galleryCarouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev(prev => ({ ...prev, gallery: galleryCarouselApi.canScrollPrev() }));
      setCanScrollNext(prev => ({ ...prev, gallery: galleryCarouselApi.canScrollNext() }));
    };

    updateScrollState();
    galleryCarouselApi.on('select', updateScrollState);
    galleryCarouselApi.on('reInit', updateScrollState);

    return () => {
      galleryCarouselApi.off('select', updateScrollState);
      galleryCarouselApi.off('reInit', updateScrollState);
    };
  }, [galleryCarouselApi]);

  
  const tournamentId = "68d5ab23e0b01103ed054bf0";

  useEffect(() => {
    const fetchData = async () => {
      const tournamentDetails = await getTournamentDetails(tournamentId);
      const tournamentPlayers = await getTournamentPlayers(tournamentId);

      try{
        setTournamentDetails(tournamentDetails);
        setTournamentPlayers(tournamentPlayers);
        console.log("Tournament Details:", tournamentDetails);
        console.log("Tournament Players:", tournamentPlayers);
      } catch (error) {
        console.error("Error setting tournament data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []); 


  const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const [isCountdownActive, setIsCountdownActive] = useState(true);

  useEffect(() => {
    const targetDate = new Date("2025-09-26T00:00:00");

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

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
  }, []);

  const matches = [
    {category: "men-singles" },
    {category: "women-singles"},
    {category: "men-doubles"},
    {category: "mixed-doubles"},
    {category: "men-singles"},
    {category: "women-doubles"},
  ];

  
  const athleteCategories = React.useMemo(() => {
    if (!tournamentPlayers || tournamentPlayers.length === 0) {
      return [];
    }
    
    return tournamentPlayers.map(format => ({
      value: format.formatName.toLowerCase(),
      label: format.formatName,
    }));
  }, [tournamentPlayers]);


  React.useEffect(() => {
    if (athleteCategories.length > 0 && !activeAthleteTab) {
      setActiveAthleteTab(athleteCategories[0].value);
    }
  }, [athleteCategories, activeAthleteTab]);

  const athletes = React.useMemo(() => {
    if (!tournamentPlayers || tournamentPlayers.length === 0) {
      return [];
    }

    const bgColors = [
      "bg-blue-600",
      "bg-orange-600",
      "bg-red-600",
      "bg-teal-600",
      "bg-indigo-600",
      "bg-purple-600",
      "bg-pink-600",
      "bg-green-600",
    ];

    const allPlayers: any[] = [];

    tournamentPlayers.forEach((format) => {
      format.participant.forEach((participant) => {
        participant.details.forEach((player) => {
          const fullName = `${player.firstName} ${player.middleName || ""} ${player.lastName}`.trim().slice(0, 10);
          
          allPlayers.push({
            id: player._id,
            name: fullName,
            image: player.passportPhoto,
            bgColor: bgColors[allPlayers.length % bgColors.length],
            country: "International",
            flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
            format: format.formatName,
            gender: player.gender,
          });
        });
      });
    });

    return allPlayers;
  }, [tournamentPlayers]);

  const videos = [
  {
    title: "Tournament Highlights: Day 1",
    description: "Catch all the action from the opening day of the championship!",
    videoUrl: "/videos/pickleball/day1-highlight-1.mp4",
    thumbnailUrl: "/videos/pickleball/day1-highlight-1.png"
  },
  {
    title: "Tournament Highlights: Day 1",
    description: "Exclusive interviews with the leading athletes.",
    videoUrl: "/videos/pickleball/day1-highlight-2.mp4",
    thumbnailUrl: ""
  },
  {
    title: "Tournament Highlights: Day 1",
    description: "A look at what goes into organizing a world-class event.",
    videoUrl: "/videos/pickleball/day1-highlight-3.mp4",
    thumbnailUrl: ""
  },
   {
    title: "Tournament Highlights: Day 1",
    description: "A look at what goes into organizing a world-class event.",
    videoUrl: "/videos/pickleball/day1-highlight-4.mp4",
    thumbnailUrl: ""
  },
  {
    title: "Tournament Highlights: Day 2",
    description: "Relive the thrilling moments of the championship final.",
    videoUrl: "/videos/pickleball/day2-highlight-1.mp4",
    thumbnailUrl: ""
  },
  {
    title: "Tournament Highlights: Day 2",
    description: "See how our athletes prepare for the intense competition.",
    videoUrl: "/videos/pickleball/day2-highlight-2.mp4",
    thumbnailUrl: ""
  },
  {
    title: "Tournament Highlights: Day 2",
    description: "A guide to making the most of your visit to RUC.",
    videoUrl: "/videos/pickleball/day2-highlight-3.mp4",
    thumbnailUrl: ""
  },
   {
    title: "Tournament Highlights: Day 2",
    description: "A guide to making the most of your visit to RUC.",
    videoUrl: "/videos/pickleball/day2-highlight-4.mp4",
    thumbnailUrl: ""
  },
   {
    title: "Tournament Highlights: Day 3",
    description: "A look at what goes into organizing a world-class event.",
    videoUrl: "/videos/pickleball/day3.mp4",
    thumbnailUrl: ""
  },
];

const galleryImages = [
  {
    title: "Opening Ceremony",
    description: "The grand opening ceremony of Pickleball by the Bay 2025",
    imageUrl: "/gallery/pickleball/1.jpg",
  },
  {
    title: "Championship Match",
    description: "Intense moments from the championship final",
    imageUrl: "/gallery/pickleball/2.jpg",
  },
  {
    title: "Victory Celebration",
    description: "Winners celebrating their incredible achievement",
    imageUrl: "/gallery/pickleball/3.jpg",
  },
  {
    title: "Player Action Shot",
    description: "Dynamic action from the court",
    imageUrl: "/gallery/pickleball/4.jpg",
  },
  {
    title: "Team Spirit",
    description: "Teams showing their unity and sportsmanship",
    imageUrl: "/gallery/pickleball/5.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/6.jpg",
  },
   {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/7.jpg",
  },
   {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/8.jpg",
  },
   {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/9.jpg",
  },
   {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/10.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/11.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/12.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/13.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/14.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/15.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/16.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/17.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/18.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/19.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/20.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/21.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/22.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/23.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/24.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/25.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/26.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/27.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/28.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/29.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/30.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/31.jpg",
  },
  {
    title: "Venue Overview",
    description: "Beautiful view of VGP Golden Beach Resort",
    imageUrl: "/gallery/pickleball/32.jpg",
  }
];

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
      title: "Association Partner",
      partners: [
        { name: "IPA", logo: "/images/partner/association/ipa.png" },
        { name: "PWR", logo: "/images/partner/association/pwr.png" },
        {
          name: "PWR Number Series",
          logo: "/images/partner/association/pwr-number-series.png",
        },
        { name: "DUPR", logo: "/images/partner/association/dupr.png" },
        { name: "TNPA", logo: "/images/partner/association/tnpa.png" },
        {
          name: "Playmaster",
          logo: "/images/partner/association/playmaster.png",
        },
      ],
    },
    {
      title: "Equipment Partner",
      partners: [
        { name: "FRANKLIN", logo: "/images/partner/equipment/franklin.png" },
      ],
    },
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

  const filteredAthletes = React.useMemo(() => {
    if (!athletes || athletes.length === 0) return [];

    const filtered = activeAthleteTab
      ? athletes.filter((athlete) => athlete.format.toLowerCase() === activeAthleteTab)
      : athletes;

    return filtered;
        // return filtered.slice(0, 10);
  }, [athletes, activeAthleteTab]);

  console.log("filteredAthletes", filteredAthletes)

  // const filteredScheduleMatches =
  //   activeScheduleTab === "all"
  //     ? matches
  //     : matches.filter((match) => match.category === activeScheduleTab);

  return (
    <div className="flex flex-col min-h-[100dvh] theme-pickleball">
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
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center text-center overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/pb-banner.jpg"
              alt="Pickleball player in action on a court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40"></div>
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

              {/* <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-4 mb-4">
                <Link href="/pickleball/pickleball-tournament-list">
                  <Button
                    variant="white"
                    className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base 
                    lg:text-lg shadow-lg transition-all duration-200">
                    View Schedule
                  </Button>
                </Link>
              </div> */}
            </div>
          </AnimatedSection>
        </section>

        {/* Countdown Timer Strip */}
        {isCountdownActive && (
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

                  <div className="flex items-center">
                    <Link href="/register">
                      <Button
                        variant="white"
                        className="font-montserrat text-white font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 bg-[#1d1c0f] hover:bg-[#1d1c0f]">
                        Register Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>
        )}

        {/* Secondary Banner Section */}
        <section
          id="secondary-banner"
          className="hidden w-full pt-12 md:pt-16 lg:pt-20 xl:pt-20 bg-white">
          <AnimatedSection>
            <div className="container px-4 md:px-6 lg:px-8">
              <div
                className="relative w-full rounded-2xl overflow-hidden cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://in.bookmyshow.com/events/ruc-music-festival/ET00462572",
                    "_blank"
                  )
                }>
                <Image
                  src="/images/music_festival_banner_desktop.jpg"
                  alt="Music Festival Banner"
                  width={1200}
                  height={600}
                  className="hidden md:block w-full h-auto transition-transform duration-300 hover:scale-105"
                  priority
                />

                <Image
                  src="/images/music_festival_banner_mobile.jpg"
                  alt="Music Festival Banner"
                  width={800}
                  height={600}
                  className="block md:hidden w-full h-auto transition-transform duration-300 hover:scale-105"
                  priority
                />

                <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300"></div>
              </div>

              <div className="flex justify-center mt-6 md:mt-8">
                <Button
                  onClick={() =>
                    window.open(
                      "https://in.bookmyshow.com/events/ruc-music-festival/ET00462572",
                      "_blank"
                    )
                  }
                  variant="default"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 hover:scale-105">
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
                    backgroundImage: "url('/images/pb-banner1.jpg')",
  backgroundPosition: "center top",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
                  }}>
                  <div className="absolute inset-0 bg-black/40 z-0"></div>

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
                      <Link href={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=draws`}>
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          View Draws
                        </Button>
                      </Link>
                      <Link href={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=player-list`}>
                        <Button
                          variant="white"
                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          View Players
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 bg-primary-foreground rounded-2xl p-6 text-white border border-gray-800 space-y-5">
                  <h3 className="text-xl md:text-3xl font-anton uppercase border-b border-primary/30 pb-2">
                    Tournament Details
                  </h3>

                  <div className="rounded-xl p-4 border border-primary/30">
                    <p className="uppercase text-gray-300 font-semibold text-sm">
                      Tournament Dates
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      September 26th, 27th & 28th – 2025
                    </p>
                  </div>

                  <div className=" rounded-xl p-4 border border-primary/30">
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

                  <div className=" rounded-xl p-4 border border-primary/30">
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

        {/* About Us Section */}
        {/* <section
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
                      <Link href="/about">
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-8 md:px-12 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200 shadow-lg">
                          Get to Know Us
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        </section> */}

        {/* Athletes Section */}
        <section
          id="athletes"
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-primary-foreground">
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Meet the Contenders
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <Link href={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=player-list`}>
                <Button
                  variant="link"
                  className="flex items-center gap-1 text-primary hover:text-primary/90 font-montserrat text-sm md:text-base">
                  View All
                </Button>
                </Link>
                <div className="hidden md:flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => athletesCarouselApi?.scrollPrev()}
                    disabled={!canScrollPrev.athletes}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground 
                    hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => athletesCarouselApi?.scrollNext()}
                    disabled={!canScrollNext.athletes}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                    <ArrowRight className="h-4 w-4" />
                    <span className="sr-only">Next slide</span>
                  </Button>
                </div>
              </div>
            </div>
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                  <p className="text-gray-500">Loading players...</p>
                </div>
            ) : (
            <Tabs
              className="w-full"
               value={activeAthleteTab} onValueChange={setActiveAthleteTab}>
              <div className="mb-6 md:mb-8">
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="inline-block min-w-full px-4 md:px-0">
                    <TabsList
                      className="flex md:grid w-full h-auto
                      bg-primary/10 border border-primary/30 rounded-xl md:rounded-2xl p-1 md:p-2 gap-1"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(athleteCategories.length, 5)}, minmax(0, 1fr))`
                      }}>
                      {athleteCategories.map((category) => (
                        <TabsTrigger
                          key={category.value}
                          value={category.value}
                          className="font-montserrat font-medium whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm flex-shrink-0">
                          {category.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>
                </div>
              </div>
              
              <Carousel
                opts={{
                  align: "start",
                }}
                setApi={setAthletesCarouselApi}
                className="w-full">
                <CarouselContent className="-ml-2 md:-ml-4">
                  {filteredAthletes.map((athlete, index) => (
                    <CarouselItem
                      key={index}
                      className={`${
                        index === filteredAthletes.length - 1
                          ? "px-2 md:px-4"
                          : "pl-2 md:pl-4"
                      } basis-[59.4117%] sm:basis-1/3 md:basis-1/4 lg:basis-1/5`}>
                      <Card
                        className={`relative h-[280px] sm:h-[300px] md:h-50 w-full overflow-hidden rounded-xl md:rounded-2xl shadow-lg 
                        transition-all duration-300 hover:scale-[1.02] bg-white`}>
                        <Image
                          src={`https://ruc-api.pripod.com/${athlete.image}`}
                          alt={athlete.name}
                          fill
                          className="object-fit z-0 p-4"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                        <div className="absolute bottom-3 md:bottom-4 text-center w-full px-2 z-20">
                          <h3 className="text-xl lg:text-xl font-montserrat font-medium text-white leading-tight">
                            {athlete.name}
                          </h3>
                        </div>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </Tabs>
            ) }
          </div>
        </section>

        {/* Videos Section */}
        <section
          id="videos"
          className="w-full pb-12 md:pb-16 lg:pb-28 xl:pb-36 bg-primary-foreground">
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Latest Videos
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => videosCarouselApi?.scrollPrev()}
                    disabled={!canScrollPrev.videos}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground 
                    hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => videosCarouselApi?.scrollNext()}
                    disabled={!canScrollNext.videos}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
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
                    <Card className="group bg-white/10 backdrop-blur-md border border-white/20 text-card-foreground rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                      <div className="relative aspect-video overflow-hidden bg-gray-900">
                        <video
                          src={video.videoUrl}
                          poster={video.thumbnailUrl}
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
        <section
          id="gallery"
          className="w-full pb-12 md:pb-16 lg:pb-28 xl:pb-36 bg-primary-foreground">
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Photo Gallery
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => galleryCarouselApi?.scrollPrev()}
                    disabled={!canScrollPrev.gallery}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground 
                    hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => galleryCarouselApi?.scrollNext()}
                    disabled={!canScrollNext.gallery}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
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
                    <Card 
                      className="group bg-white border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full"
                    >
                      <div 
                        className={`relative overflow-hidden cursor-pointer w-full ${
                          expandedImageIndex === index 
                            ? "aspect-[16/10]" 
                            : "aspect-video"
                        }`}
                      >
<Image
  src={image.imageUrl}
  alt={image.title}
  fill
  onClick={() => openLightbox(index)} // 👈 open lightbox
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
      className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
    >
      ✕
    </button>

    {/* Prev Button */}
    <button
      onClick={prevImage}
      className="absolute left-4 text-white text-3xl hover:text-gray-300 select-none"
    >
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
      className="absolute right-4 text-white text-3xl hover:text-gray-300 select-none"
    >
      ›
    </button>

    {/* Controls */}
    <div className="absolute bottom-6 flex gap-6 text-white">
      <button
        onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
        className="bg-white/20 px-3 py-1 rounded hover:bg-white/30"
      >
        Zoom +
      </button>
      <button
        onClick={() => setZoom((z) => Math.max(z - 0.2, 1))}
        className="bg-white/20 px-3 py-1 rounded hover:bg-white/30"
      >
        Zoom –
      </button>
      <button
        onClick={handleShare}
        className="bg-white/20 px-3 py-1 rounded hover:bg-white/30"
      >
        Share
      </button>
    </div>
  </div>
)}

        </section>

        {/* Visitors Section */}
<section
          id="visitors"
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-white">
          <div className="container px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                Visitor Information
              </h2>
              <p className="text-base sm:text-lg md:text-xl font-montserrat text-black/80 max-w-3xl mx-auto leading-relaxed px-4">
                Everything you need for an unforgettable tournament experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {/* Tournament Handbook Card */}
              <Card className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden hover:bg-white/15">
                <div className="relative h-48 sm:h-64">
                  <div className="absolute inset-0 bg-[url('/images/handbook.jpg')] bg-cover bg-center"></div>
                  <div className="absolute inset-0 bg-black/20 z-10">
                    <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                      <h3 className="text-2xl md:text-3xl font-anton tracking-tight mb-1 md:mb-2">
                        Tournament Handbook
                      </h3>
                      <p className="text-white/90 font-montserrat text-base md:text-lg">
                        Complete tournament guide
                      </p>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 md:p-8">
                  <p className="font-montserrat text-black/80 text-sm md:text-base lg:text-lg mb-6 md:mb-8 leading-relaxed">
                    Download our comprehensive tournament handbook with all the essential information you need for game day.
                  </p>

                  <a
                    href="/images/RUC-Tournament-Handbook-3.0.pdf"
                    download
                    className="inline-flex items-center justify-center gap-2 font-montserrat font-bold border-primary-foreground text-primary-foreground hover:border-none hover:bg-transparent hover:text-black hover:underline">
                    <Download className="h-4 w-4" />
                    Download Handbook
                  </a>
                </CardContent>
              </Card>

              {/* Visitor Information Card */}
              <Card className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden hover:bg-white/15">
                <div className="relative h-48 sm:h-64">
                  <div className="absolute inset-0 bg-[url('/gallery/pickleball/22.jpg')] bg-cover bg-center"></div>
                  <div className="absolute inset-0 bg-black/20 z-10">
                    <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                      <h3 className="text-2xl md:text-3xl font-anton tracking-tight mb-1 md:mb-2">
                        Plan Your Visit
                      </h3>
                      <p className="text-white/90 font-montserrat text-base md:text-lg">
                        Essential visitor information
                      </p>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 md:p-8">
                  <p className="font-montserrat text-black/80 text-sm md:text-base lg:text-lg mb-6 md:mb-8 leading-relaxed">
                    Discover everything you need to know about visiting the tournament, including venue maps, parking information, and local amenities.
                  </p>

                  <a
                    href="/images/Visitor-Guide.pdf"
                    download
                    className="inline-flex items-center justify-center gap-2 font-montserrat font-bold border-primary-foreground text-primary-foreground hover:border-none hover:bg-transparent hover:text-black hover:underline">
                    <Download className="h-4 w-4" />
                    Download Guide
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Partners & Sponsors Section */}
        <section
          id="partners-sponsors"
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-primary-foreground  px-4 md:px-6 lg:px-8">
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

        {/* Live Channels Section */}
        <AnimatedSection>
          <section
            id="live-channels"
            className="relative w-full py-12 md:py-16 lg:py-28 xl:py-36 flex items-center justify-center text-center overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
              <Image
                src="/images/pb-banner2.jpg"
                alt="Padel player in action"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
            <div className="relative z-10 container px-4 md:px-6 lg:px-8">
              <h2 className="mb-5 font-anton text-center md:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
                Stream the excitement live with us
              </h2>
            </div>
          </section>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
}