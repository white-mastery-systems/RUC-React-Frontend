
"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Footer from "./footer/page";
import React, { useEffect, useState, useRef } from "react";
import AnimatedSection from "./components/AnimatedSection/page";
import { MegaMenuHeader } from "./components/megaheader/MegaMenuHeader";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";

interface SportCategory {
  id: string;
  name: string;
  image: string;
  description: string;
}

const movements = [
  {
    id: 1,
    title: "Register",
    description: "Show your game — register today and take the field!",
    btnText: "Join Now",
  },
  {
    id: 2,
    title: "Partner with Us ",
    description: "Team up with us and shape the future of sports.",
    btnText: "Partner Up",
  },
  {
    id: 3,
    title: "Get Involved",
    description: "Fuel the spirit of sports — volunteer and make an impact!",
    btnText: "Volunteer",
  },
];
const sportsCategories: SportCategory[] = [
  {
    id: "pickleball",
    name: "Pickleball",
    image:
      "https://images.unsplash.com/photo-1618551763300-dc7eb8ce3560?q=80&w=775&auto=format&fit=crop",
    description: "Pickleball",
  },
  {
    id: "esports",
    name: "Esports",
    image: "/images/2149350009.jpg",
    description: "Esports",
  },
  {
    id: "football",
    name: "FOOTBALL",
    image:
      "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=400&h=600&fit=crop",
    description: "American Football",
  },
  {
    id: "Futsal",
    name: "Futsal",
    image:
      "https://images.unsplash.com/photo-1676444920926-c8a084ec4003?w=356&dpr=2&h=540&auto=format&fit=crop",
    description: "Futsal",
  },
  {
    id: "Padel",
    name: "Padel",
    image:
      "https://images.unsplash.com/photo-1526888935184-a82d2a4b7e67?q=80&w=1170&auto=format&fit=crop",
    description: "Padel",
  },
  {
    id: "tennis",
    name: "TENNIS",
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=600&fit=crop",
    description: "Tennis",
  },
  {
    id: "Table Tennis",
    name: "TABLE TENNIS",
    image:
      "https://plus.unsplash.com/premium_photo-1672176758793-86714e201c27?q=80&w=735&auto=format&fit=crop",
    description: "Table Tennis",
  },
  {
    id: "Competitive Sailing",
    name: "SAILING",
    image:
      "https://images.unsplash.com/photo-1716900605432-585ca90021b9?q=80&w=687&auto=format&fit=crop",
    description: "Competitive Sailing",
  },
  {
    id: "Boxing",
    name: "BOXING",
    image:
      "https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?w=600&auto=format&fit=crop",
    description: "Boxing",
  },
  {
    id: "Field Athletics",
    name: "FIELD ATHLETICS",
    image:
      "https://images.unsplash.com/photo-1547941126-3d5322b218b0?q=80&w=687&auto=format&fit=crop",
    description: "Field Athletics",
  },
  {
    id: "Track Athletics",
    name: "TRACK ATHLETICS",
    image:
      "https://images.unsplash.com/photo-1624665768747-1315fc461b41?q=80&w=1026&auto=format&fit=crop",
    description: "Track Athletics",
  },
  {
    id: "basketball",
    name: "BASKETBALL",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=600&fit=crop",
    description: "Basketball",
  },

  {
    id: "Motor Racing",
    name: "MOTOR RACING",
    image:
      "https://images.unsplash.com/photo-1489731007795-388eee095ff6?q=80&w=1187&auto=format&fit=crop",
    description: "Motor Racing",
  },
  {
    id: "Cycle Racing",
    name: "CYCLE RACING",
    image:
      "https://images.unsplash.com/photo-1605050825077-289f85b6cf43?q=80&w=1170&auto=format&fit=crop",
    description: "Cycle Racing",
  },
  {
    id: "Triathlon",
    name: "TRIATHLON",
    image:
      "https://images.unsplash.com/photo-1633653872373-b3fd8eaf72a6?q=80&w=687&auto=format&fit=crop",
    description: "Triathlon",
  },
];

export default function Component() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [mouseStartX, setMouseStartX] = useState<number | null>(null);
  const [scrollStartLeft, setScrollStartLeft] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const updateArrowState = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;

    setCanScrollLeft(scrollLeft > 0); // left arrow enabled if scrollLeft > 0
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1); // right arrow enabled if not at end
  };

  const getScrollAmount = () => {
    if (scrollContainerRef.current) {
      const containerWidth = scrollContainerRef.current.clientWidth;
      // Scroll by one card width based on screen size
      if (window.innerWidth >= 1024) {
        return containerWidth / 6.5; // Desktop: scroll by ~1 card
      } else if (window.innerWidth >= 768) {
        return containerWidth / 3.5; // Tablet: scroll by ~1 card
      } else {
        return containerWidth / 1.5; // Mobile: scroll by ~1 card
      }
    }
    return 300;
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = getScrollAmount();
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(updateArrowState, 100);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = getScrollAmount();
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(updateArrowState, 100);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null || !isDragging) {
      setIsDragging(false);
      return;
    }

    const distance = touchStart - touchEnd;
    if (distance > 20) scrollRight(); // swipe left
    else if (distance < -20) scrollLeft(); // swipe right

    setIsDragging(false);
    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleTouchCancel = () => {
    setIsDragging(false);
    setTouchStart(null);
    setTouchEnd(null);
  };
  // Handle mouse down (start drag)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsMouseDown(true);
    setMouseStartX(e.clientX);
    setScrollStartLeft(scrollContainerRef.current.scrollLeft);
  };

  // Handle mouse move (while dragging)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || mouseStartX === null || scrollStartLeft === null)
      return;
    e.preventDefault(); // Prevent text/image selection
    const dx = e.clientX - mouseStartX;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollStartLeft - dx;
    }
  };

  // Handle mouse up
  const handleMouseUp = () => {
    setIsMouseDown(false);
    setMouseStartX(null);
    setScrollStartLeft(null);
  };

  // Handle mouse leave (stop dragging if cursor leaves container)
  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  // video section
  const [hoveredVideoCard, setHoveredVideoCard] = useState<string | null>(null);
  const videoScrollContainerRef = useRef<HTMLDivElement>(null);
  const [videoTouchStart, setVideoTouchStart] = useState<number | null>(null);
  const [videoTouchEnd, setVideoTouchEnd] = useState<number | null>(null);
  const [videoIsDragging, setVideoIsDragging] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [isVideoScrollableLeft, setIsVideoScrollableLeft] = useState(false);
const [isVideoScrollableRight, setIsVideoScrollableRight] = useState(true);


const checkVideoScrollButtons = () => {
  if (!videoScrollContainerRef.current) return;

  const { scrollLeft, scrollWidth, clientWidth } = videoScrollContainerRef.current;

  setIsVideoScrollableLeft(scrollLeft > 0);
  setIsVideoScrollableRight(scrollLeft + clientWidth < scrollWidth - 1);
};

// Run on mount + whenever container scrolls
useEffect(() => {
  const container = videoScrollContainerRef.current;
  if (!container) return;

  checkVideoScrollButtons();
  container.addEventListener("scroll", checkVideoScrollButtons);

  return () => container.removeEventListener("scroll", checkVideoScrollButtons);
}, []);
const videos = [
  {
    id: 1,
    title: "AGS Cinemas Reel",
    subtitle: "Exclusive Event Coverage",
    thumbnail: "/videos/ags.png",
    duration: "00:19",
    videoUrl: "/videos/ags-reel.mp4",
  },
  {
    id: 2,
    title: "Pickleball Challenge",
    subtitle: "Game Highlights Reel",
    thumbnail: "/videos/pickleball-chalange.png",
    duration: "00:51",
    videoUrl: "/videos/pickleball-chalange-with-subtitle.mp4",
  },
  {
    id: 3,
    title: "RUC Film Festival",
    subtitle: "Cinematic Highlights Reel",
    thumbnail: "/videos/sff-highlights.png",
    duration: "00:38",
    videoUrl: "/videos/ruc-film-festival-highlights.mp4",
  },
  {
    id: 4,
    title: "Brigade Event",
    subtitle: "Updated Exclusive Reel",
    thumbnail: "/videos/updated-brigade.png",
    duration: "00:24",
    videoUrl: "/videos/updated-brigade-reel.mp4",
  },
  
];


  // Handler function for video clicks
  const handleVideoClick = (videoId) => {
    setPlayingVideoId(playingVideoId === videoId ? null : videoId);
  };

  // Function to extract YouTube video ID from URL
  const getYouTubeVideoId = (url) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const getVideoScrollAmount = () => {
    if (videoScrollContainerRef.current) {
      const containerWidth = videoScrollContainerRef.current.clientWidth;
      if (window.innerWidth >= 1024) {
        return containerWidth / 4; // Desktop: scroll by ~1 card
      } else if (window.innerWidth >= 768) {
        return containerWidth / 2.5; // Tablet: scroll by ~1 card
      } else {
        return containerWidth / 1.2; // Mobile: scroll by ~1 card
      }
    }
    return 300;
  };

  const scrollVideoLeft = () => {
    if (videoScrollContainerRef.current) {
      const scrollAmount = getVideoScrollAmount();
      videoScrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });setTimeout(checkVideoScrollButtons, 300);
    }
  };

  const scrollVideoRight = () => {
    if (videoScrollContainerRef.current) {
      const scrollAmount = getVideoScrollAmount();
      videoScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });setTimeout(checkVideoScrollButtons, 300);
    }
  };

  const handleVideoTouchStart = (e: React.TouchEvent) => {
    setVideoIsDragging(true);
    setVideoTouchEnd(null);
    setVideoTouchStart(e.targetTouches[0].clientX);
  };

  const handleVideoTouchMove = (e: React.TouchEvent) => {
    if (!videoIsDragging) return;
    setVideoTouchEnd(e.targetTouches[0].clientX);
  };

  const handleVideoTouchEnd = () => {
    if (!videoTouchStart || !videoTouchEnd || !videoIsDragging) {
      setVideoIsDragging(false);
      return;
    }

    const distance = videoTouchStart - videoTouchEnd;
    const isLeftSwipe = distance > 30;
    const isRightSwipe = distance < -30;

    if (isLeftSwipe) {
      scrollVideoRight();
    } else if (isRightSwipe) {
      scrollVideoLeft();
    }

    setVideoIsDragging(false);
    setVideoTouchStart(null);
    setVideoTouchEnd(null);
  };

  const handleVideoTouchCancel = () => {
    setVideoIsDragging(false);
    setVideoTouchStart(null);
    setVideoTouchEnd(null);
  };

  // News and Events
  const [hoveredNewsCard, setHoveredNewsCard] = useState(null);
  const newsScrollContainerRef = useRef(null);
  const [newsTouchStart, setNewsTouchStart] = useState(null);
  const [newsTouchEnd, setNewsTouchEnd] = useState(null);
  const [newsIsDragging, setNewsIsDragging] = useState(false);
  const [isNewsScrollableLeft, setIsNewsScrollableLeft] = useState(false);
  const [isNewsScrollableRight, setIsNewsScrollableRight] = useState(true);

  const checkNewsScrollButtons = () => {
    if (!newsScrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } =
      newsScrollContainerRef.current;

    setIsNewsScrollableLeft(scrollLeft > 0);
    setIsNewsScrollableRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  // Run on mount + whenever container scrolls
  useEffect(() => {
    const container = newsScrollContainerRef.current;
    if (!container) return;

    checkNewsScrollButtons();
    container.addEventListener("scroll", checkNewsScrollButtons);

    return () =>
      container.removeEventListener("scroll", checkNewsScrollButtons);
  }, []);
  // Sample news data
  const newsItems = [
    {
      id: 1,
      title: "Music festival",
      excerpt:
        "Experience the power of music through performances that inspire, connect, and captivate on the big stage.",
      image: "/images/day3_banner.jpg",
      date: "September 26-28, 2025",
      category: "Music Festival",
    },
    {
      id: 2,
      title: "Pickleball by the bay",
      excerpt:
        "Witness thrilling matches, roaring crowds, and non-stop energy at India’s biggest pickleball celebration.",
      image: "/images/ruc-1.jpg",
      date: "September 26-28, 2025",
      category: "Tournament",
    },
    // {
    //   id: 3,
    //   title: "Esports",
    //   excerpt:
    //     " Witness electrifying BGMI and EA SPORTS FC™ 25 battles as players clash for the ultimate championship.",
    //   image: "/images/47444.jpg",
    //   date: "October 7–15, 2025",
    //   category: "Tournament",
    // },
        {
      id: 4,
      title: "Sports film festival",
      excerpt:
        "Experience the power of sport through stories that inspire, connect, and captivate on the big screen.",
      image: "/images/sports-film-festival.jpg",
      date: "September 03-04, 2025",
      category: "Film Festival",
    },
  ];

  // Sample events data
  // const upcomingEvents = [
  //   {
  //     id: 1,
  //     title: "Music festival",
  //     date: "September 26-28, 2025",
  //     location: "VGP Golden Beach Resort Chennai",
  //     category: "Music",
  //     image: "/images/day2_vertical.jpg",
  //     link: "/music-festival",
  //   },
  //   {
  //     id: 2,
  //     title: "Pickleball by the bay",
  //     date: "September 26-28, 2025",
  //     location: "VGP Golden Beach Resort Chennai",
  //     category: "Tournament",
  //     image: "/images/ruc-1.jpg",
  //     link: "/pickleball",
  //   },
  //   // {
  //   //   id: 3,
  //   //   title: "Esports",
  //   //   date: "October 7–15, 2025",
  //   //   location: "Coimbatore",
  //   //   category: "Tournament",
  //   //   image: "/images/47444.jpg",
  //   //   link: "/esports",
  //   // },
  // ];

  const upcomingEvents = []

  const getNewsScrollAmount = () => {
    if (newsScrollContainerRef.current) {
      const containerWidth = newsScrollContainerRef.current.clientWidth;
      if (window.innerWidth >= 1024) {
        return containerWidth / 3; // Desktop: scroll by ~1 card
      } else if (window.innerWidth >= 768) {
        return containerWidth / 2; // Tablet: scroll by ~1 card
      } else {
        return containerWidth / 1.2; // Mobile: scroll by ~1 card
      }
    }
    return 300;
  };

  const scrollNewsLeft = () => {
    if (newsScrollContainerRef.current) {
      const scrollAmount = getNewsScrollAmount();
      newsScrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkNewsScrollButtons, 300);
    }
  };

  const scrollNewsRight = () => {
    if (newsScrollContainerRef.current) {
      const scrollAmount = getNewsScrollAmount();
      newsScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkNewsScrollButtons, 300);
    }
  };

  const handleNewsTouchStart = (e) => {
    setNewsIsDragging(true);
    setNewsTouchEnd(null);
    setNewsTouchStart(e.targetTouches[0].clientX);
  };

  const handleNewsTouchMove = (e) => {
    if (!newsIsDragging) return;
    setNewsTouchEnd(e.targetTouches[0].clientX);
  };

  const handleNewsTouchEnd = () => {
    if (!newsTouchStart || !newsTouchEnd) return;

    const distance = newsTouchStart - newsTouchEnd;
    if (distance > 30) scrollNewsRight();
    else if (distance < -30) scrollNewsLeft();

    setNewsTouchStart(null);
    setNewsTouchEnd(null);
  };

  const handleNewsTouchCancel = () => {
    setNewsIsDragging(false);
    setNewsTouchStart(null);
    setNewsTouchEnd(null);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Tournament: "bg-blue-100 text-blue-800",
      Movie: "bg-green-100 text-green-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const heroImages = [
    "/images/home-banner1.jpg",
    "/images/home-banner2.jpg",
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
    const filmFestivalDate = new Date("2025-09-03T00:00:00");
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
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);
  return (
    <div className="flex flex-col min-h-[100dvh]">
      {/* <Header /> */}
      <MegaMenuHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `url('${image}')`,
              }}
            />
          ))}
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <AnimatedSection>
              <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
                <span className="text-white">WHERE</span>
                <span className="outline-text">LEGENDS</span>
                <span className="text-white">RISE</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <p className="text-base sm:text-lg md:text-xl lg:text-xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 py-5">
                Step into the arena of high-stakes battles, electric crowds, and
                unforgettable moments of the pickleball tournament.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/pickleball">
                  <Button
                    size="lg"
                    className="w-full md:w-auto bg-primary text-white font-semibold px-8 py-3 text-lg font-montserrat">
                    Pickleball
                  </Button>
                </Link>
                <Link href="/music-festival">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-semibold 
                  px-8 py-3 text-lg font-montserrat bg-transparent">
                  Music Festival
                </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* About RUC Section */}
        <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
            <div className="container mx-auto px-4 max-w-4xl text-center">
              {/* Badge */}
              <div className="inline-block mb-8"></div>

              {/* Main heading with embedded circular images */}
              <div className="relative mb-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black font-anton font-medium leading-normal md:!leading-[78px]">
                  We are a community of passionate{" "}
                  <span className="relative inline-block">
                    <img
                      src="/images/join-ruc.jpg"
                      alt="Athletes training"
                      className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-full object-cover align-middle"
                    />
                  </span>{" "}
                  athletes and adventurers{" "}
                  <span className="relative inline-block">
                    <img
                      src="/images/sports-equipment-collection.jpg"
                      alt="Sports equipment"
                      className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-3xl object-cover align-middle"
                    />
                  </span>{" "}
                  dedicated to creating unforgettable experiences in competitive
                  sports.
                </h2>
              </div>

              {/* CTA Button */}
              <Link href="/about">
                <Button
                  size="lg"
                  className="bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                  More About Us
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </section>

        {/* Sports We Cover */}
        {/* <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-primary" id="sports">
          <div className="mx-auto">
            <AnimatedSection>
              <div className="flex justify-between items-start md:mb-22 mb-10 md:mx-[2.4%] mx-[3.4%]">
                <h2 className="font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                  Sports We Cover
                </h2>

                <div className="flex gap-2 mt-2">
                  <Button
                    onClick={scrollLeft}
                    disabled={!canScrollLeft}
                    className="bg-white/80 hover:bg-white/90 rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                    aria-label="Previous cards">
                    <ChevronLeft className="w-[20px] h-18 text-primary" />
                  </Button>
                  <Button
                    onClick={scrollRight}
                    disabled={!canScrollRight}
                    className="bg-white/80 hover:bg-white/90  rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                    aria-label="Next cards">
                    <ChevronRight className="w-6 h-6 text-primary" />
                  </Button>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative overflow-hidden  ml-0">
                <div
                  ref={scrollContainerRef}
                  className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide pb-4 -mr-4 pr-4 scroll-smooth "
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitScrollbar: { display: "none" },
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                  }}
                  onScroll={updateArrowState}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={handleTouchCancel}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseLeave}>
                  {sportsCategories.map((sport, index) => (
                    <div
                      key={`${sport.id}-${index}`}
                      className={`relative flex-shrink-0 overflow-hidden rounded-xl cursor-pointer group transition-all duration-800 
                      md:h-[500px] h-[350px] min-w-[200px] scrollSnapAlign: start  md:first:ml-[2.4%] first:ml-[3.5%]
                      ${index % 2 === 1 ? "mt-10 sm:mt-10 lg:mt-16" : ""} 
                      w-[calc((100vw-4rem)/1.5-1rem)] md:w-[calc((100vw-6rem)/3.5-1.5rem)] lg:w-[calc((100vw-8rem)/5.5-2rem)]
                      ${
                        index === sportsCategories.length - 1 ? "mr-[2%]" : ""
                      } `}
                      onMouseEnter={() =>
                        setHoveredCard(`${sport.id}-${index}`)
                      }
                      onMouseLeave={() => setHoveredCard(null)}
                      onTouchStart={(e) => e.stopPropagation()}>

                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                        style={{
                          backgroundImage: `url(${sport.image})`,
                        }}
                      />

                      <div
                        className={`absolute inset-0 transition-opacity duration-800 ease-out ${
                          hoveredCard === `${sport.id}-${index}`
                            ? "opacity-100"
                            : "opacity-60"
                        }`}
                        style={{
                          background:
                            "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.0))",
                        }}
                      />

                      <div className="absolute inset-0 flex flex-col justify-end items-center p-4">
                        <h2
                          className="text-xl sm:text-3xl lg:text-4xl uppercase font-montserrat font-medium text-white
                              transition-all duration-500 ease-in-out
                              opacity-100 translate-y-0
                              md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0"
                          style={{
                            writingMode: "vertical-rl",
                            textOrientation: "mixed",
                            letterSpacing: "0.1em",
                          }}>
                          {sport.name}
                        </h2>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section> */}

        {/* Tournaments Section */}
        <section
          id="tournaments"
          className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white hidden">
          <AnimatedSection>
            <div className="space-y-4 md:space-y-6 container">
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                Upcoming Tournaments
              </h2>
            </div>
          </AnimatedSection>

          <div className="container-fluid px-4 md:px-6 lg:px-8 md:pt-10 pt-8">
            <AnimatedSection delay={0.2}>
              <div className="md:max-w-6xl mx-auto">
                <div
                  className="lg:col-span-2 relative rounded-xl overflow-hidden p-6 md:p-8 flex flex-col 
                  justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center mx-auto "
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
                            <div className="md:text-xs text-[8px] font-belleza opacity-90 mt-1 capitalize text-white">
                              {unit}
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg ">
                      Witness thrilling matches, roaring crowds, and non-stop
                      energy at India’s biggest pickleball celebration.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Link href="/pickleball">
                        <Button className="bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                          Know More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
                {/* Esports */}
                {/* <div
                  className="lg:col-span-2 relative rounded-xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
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
                            <div className="md:text-xs text-[8px] font-belleza  opacity-90 mt-1 capitalize text-white">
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
                        <Button className="bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                          Know More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div> */}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* RUC Music Festival */}
<section
  className="relative hidden min-h-[100vh] flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#1E4399_0%,_#101131_100%)] bg-cover bg-center"
  // style={{
  //   backgroundImage:
  //     "url('images/music_festival_banner_desktop.jpg')",
  // }}
>
  {/* Optional overlay */}
  {/* <div className="absolute inset-0 bg-black/30"></div> */}

          {/* <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover">
            <source
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4729196-hd_1920_1080_25fps-yXdfqaw5OzWGwhjJBn5i0iu4b7UhQL.mp4"
              type="video/mp4"
            />
          </video> */}

          {/* <div className="absolute inset-0 bg-black/50" /> */}
          <AnimatedSection>
            <div className="relative z-10 text-center max-w-4xl mx-auto px-4 text-white space-y-4 md:space-y-6">
              <h2 className="text-center font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                Music Festival
              </h2>
              <p className="text-center text-l text-white sm:text-xl md:text-2xl lg:text-xl xl:text-3xl uppercase font-montserrat">
                September 26-28, 2025
              </p>

              <div className="max-w-4xl mx-auto px-5">
                <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-gray-200 mb-4">
                  Experience the power of music through unforgettable performances. Celebrate diverse sounds, iconic artists, and the human spirit that unites 
                  audiences through rhythm, melody, and harmony across all genres.
                </p>
              </div>
              <Link href="/music-festival">
                <Button variant="white"
                  size="lg"
                  className="font-semibold px-8 py-3 text-lg font-montserrat">
                  Know More
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </section>

        {/* Featured Videos & Stories */}
<section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
  <div className="mx-auto">
    {/* Header with Navigation */}
    <AnimatedSection>
      <div className="flex justify-between items-start mb-10 md:mx-[2.4%] mx-[3.4%]">
        <h2 className="font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
          Featured Videos & Stories
        </h2>

        {/* Navigation Arrows - Only show if scrollable */}
        {(isVideoScrollableLeft || isVideoScrollableRight) && (
          <div className="flex gap-3">
            <Button
              onClick={scrollVideoLeft}
              disabled={!isVideoScrollableLeft}
              className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                !isVideoScrollableLeft ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              aria-label="Previous videos">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </Button>
            <Button
              onClick={scrollVideoRight}
              disabled={!isVideoScrollableRight}
              className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                !isVideoScrollableRight ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              aria-label="Next videos">
              <ChevronRight className="w-5 h-5 text-white" />
            </Button>
          </div>
        )}
      </div>
    </AnimatedSection>
    
    <AnimatedSection delay={0.2}>
      {/* Video Cards Slider */}
      <div className="">
        <div className="relative overflow-hidden mx-0 w-100">
          <div
            ref={videoScrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 scroll-smooth select-none px-[2.4%]"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
            onTouchStart={handleVideoTouchStart}
            onTouchMove={handleVideoTouchMove}
            onTouchEnd={handleVideoTouchEnd}
            onTouchCancel={handleVideoTouchCancel}
            onMouseDown={(e) => {
              e.preventDefault();
              setVideoIsDragging(true);
              setVideoTouchStart(e.clientX);
            }}
            onMouseMove={(e) => {
              if (!videoIsDragging) return;
              e.preventDefault();
              setVideoTouchEnd(e.clientX);
            }}
            onMouseUp={() => {
              if (!videoTouchStart || !videoTouchEnd || !videoIsDragging) {
                setVideoIsDragging(false);
                return;
              }
              const distance = videoTouchStart - videoTouchEnd;
              const isLeftSwipe = distance > 50;
              const isRightSwipe = distance < -50;

              if (isLeftSwipe) {
                scrollVideoRight();
              } else if (isRightSwipe) {
                scrollVideoLeft();
              }

              setVideoIsDragging(false);
              setVideoTouchStart(null);
              setVideoTouchEnd(null);
            }}
            onMouseLeave={() => {
              setVideoIsDragging(false);
              setVideoTouchStart(null);
              setVideoTouchEnd(null);
            }}>
            {videos.map((video) => (
              <div
                key={video.id}
                className="flex-shrink-0 w-[80vw] sm:w-[300px] md:w-[350px] lg:w-[380px] xl:w-[calc(25%-18px)] 2xl:w-[calc(25%-18px)] scroll-snap-align-start">
                {/* Video Card */}
                <div
                  className="relative group cursor-pointer transition-all duration-500 mb-4 
                  h-[220px] sm:h-[250px] md:h-[280px]"
                  onClick={() => handleVideoClick(video.id)}
                  onMouseEnter={() => setHoveredVideoCard(video.id.toString())}
                  onMouseLeave={() => setHoveredVideoCard(null)}
                  onTouchStart={(e) => e.stopPropagation()}>
                  {/* Video Thumbnail or Embedded Player */}
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                    {playingVideoId === video.id ? (
                      // Embedded Video Player
                      <video
                        src={video.videoUrl}
                        autoPlay
                        controls
                        className="w-full h-full object-cover"
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <>
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div
                            className={`bg-white/90 rounded-full p-4 transition-all duration-500 ${
                              hoveredVideoCard === video.id.toString()
                                ? "scale-110 bg-white shadow-2xl"
                                : "scale-100 hover:scale-105"
                            }`}>
                            <Play className="w-5 h-5 text-primary ml-1" />
                          </div>
                        </div>

                        {/* Duration Badge */}
                        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-lg">
                          <span className="text-white text-sm font-medium">
                            {video.duration}
                          </span>
                        </div>
                      </>
                    )}

                    {/* Hover Border Effect */}
                    <div
                      className={`absolute inset-0 rounded-2xl  transition-all duration-300 `}
                    />
                  </div>
                </div>

                {/* Content Outside Card */}
                <div className="px-2">
                  <div
                    className={`transform transition-all duration-500 ${
                      hoveredVideoCard === video.id.toString()
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-90"
                    }`}>
                    <h3 className="text-black text-xl font-black tracking-wide mb-1">
                      {video.title}
                    </h3>

                    <div className="text-black font-medium mb-1">
                      {video.subtitle}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  </div>
</section>

        {/* Join RUC Movement */}
        <section className=" md:px-[2.4%] px-[3.4%] bg-white">
          <div
            className="relative  bg-cover bg-center bg-no-repeat rounded-xl overflow-hidden
            bg-[url('/images/join-ruc.jpg')]
    md:bg-[url('/images/join-ruc.jpg')]">
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 " />

            {/* Full Width Content */}
            <div className="relative z-10 w-full h-full flex items-center py-20">
              <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 lg:px-16">
                {/* Left Content */}
                <AnimatedSection>
                  <div className="flex flex-col justify-center space-y-8 lg:pr-8">
                    <div className="space-y-4 md:space-y-6">
                      <h2 className="font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                        Join RUC Movement
                      </h2>
                      <p className="text-sm md:text-base lg:text-lg font-montserrat text-gray-200 mb-8">
                        Experience the power of sport through stories that
                        inspire, connect, and captivate on the big screen.
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="">
                      <Link href="https://www.youtube.com/@RiseUpChampionship">
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                          Follow & Watch
                        </Button>
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
                {/* Right Side - News Cards */}
                <div className="flex flex-col justify-center space-y-6 lg:pl-8">
                  {movements.map((item, index) => (
                    <AnimatedSection key={item.id} delay={0.2 * index}>
                      <div
                        key={item.id}
                        className=" bg-white/95 backdrop-blur-md rounded-xl p-4 flex gap-6 
                        hover:bg-white hover:shadow-2xl transition-all duration-100 transform hover:scale-[1.02] cursor-pointer group border border-white/20">
                        {/* Content */}
                        <div className="flex-1 min-w-0 flex md:flex-row flex-col justify-between md:gap-6 gap-3 md:items-center items-start ">
                          <div className="">
                            <h3 className="text-black text-xl font-black tracking-wide mb-1">
                              {item.title}
                            </h3>
                            <p className="text-black text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                              {item.description}
                            </p>
                          </div>
                          <Link href="/contact">
                          <Button
                            variant="link"
                            size="lg"
                            className="underline font-semibold p-0 font-montserrat justify-start">
                            {item.btnText}
                            <ArrowUpRight className="w-4 h-4 hover:ml-2" />
                          </Button>
                          </Link>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* News and Events */}
        <section className="py-16 bg-white" id="newandevents">
          <div className="max-w-8xl container mx-auto px-4">
            {/* Section Header */}
            <AnimatedSection>
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                  News & Events
                </h2>
                <div className="max-w-2xl mx-auto px-5">
                  <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black/80 max-w-2xl mx-auto">
                    Stay updated with the latest news, tournaments, and events
                    in the world of sports
                  </p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-8">
                {/* Latest News Section - Takes 2/3 width */}
                <div className="lg:col-span-1 flex flex-col bg-primary/20 rounded-xl p-4 shadow lg:sticky lg:top-2">
                  {/* News Header */}
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-black font-montserrat">
                      Latest News
                    </h3>

                    {/* Navigation */}
                    <div className="flex gap-2">
                      <Button
                        onClick={scrollNewsLeft}
                        disabled={!isNewsScrollableLeft}
                        className="bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                        aria-label="Previous news">
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </Button>
                      <Button
                        onClick={scrollNewsRight}
                        disabled={!isNewsScrollableRight}
                        className="bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                        aria-label="Next news">
                        <ChevronRight className="w-5 h-5 text-white" />
                      </Button>
                    </div>
                  </div>

                  {/* News Cards Slider */}
                  <div className="relative overflow-hidden">
                    <div
                      ref={newsScrollContainerRef}
                      className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                        scrollSnapType: "x mandatory",
                        WebkitOverflowScrolling: "touch",
                      }}
                      onTouchStart={handleNewsTouchStart}
                      onTouchMove={handleNewsTouchMove}
                      onTouchEnd={handleNewsTouchEnd}
                      onTouchCancel={handleNewsTouchCancel}>
                      {newsItems.map((news) => (
                        <div
                          key={news.id}
                          className="relative flex-shrink-0 group cursor-pointer flex flex-col w-full "
                          style={{ scrollSnapAlign: "start" }}
                          onMouseEnter={() =>
                            setHoveredNewsCard(news.id.toString())
                          }
                          onMouseLeave={() => setHoveredNewsCard(null)}
                          onTouchStart={(e) => e.stopPropagation()}>
                          <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-all duration-500 flex flex-col h-full">
                            {/* News Image */}
                            <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
                              <img
                                src={news.image}
                                alt={news.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                              {/* Category Badge */}
                              <div className="absolute top-4 left-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                                    news.category
                                  )}`}>
                                  {news.category}
                                </span>
                              </div>
                              {/* Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            {/* News Content */}
                            <div className="p-4 flex flex-col flex-grow">
                              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{news.date}</span>
                                </div>
                              </div>

                              <h4 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                {news.title}
                              </h4>

                              <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                                {news.excerpt}
                              </p>

                              {/* <button className="text-primary font-semibold text-sm hover:text-primary transition-colors duration-300 flex items-center gap-1 group mt-auto">
                                Read More
                                <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                              </button> */}
                            </div>
                          </div>
                          <div className="flex justify-start">
                            {/* <Button className="mt-3 bg-primary  text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                              View All News
                            </Button> */}
                                                     {/* <Button
                            variant="link"
                            size="lg"
                            className="mt-3 mx-3 underline font-semibold p-0 font-montserrat justify-start">
                            View All News
                            <ArrowUpRight className="w-4 h-4 hover:ml-2" />
                          </Button> */}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="lg:col-span-1 flex flex-col bg-primary/20 rounded-xl p-4 shadow">
                  <div className=" h-full flex flex-col">
                    <h3 className="text-2xl font-bold text-black mb-6">
                      Upcoming Events
                    </h3>

                    {/* Scrollable Events */}
<div className="space-y-4 overflow-y-auto flex-1">
  {upcomingEvents.length > 0 ? (
    upcomingEvents.map((event) => (
      <Link
        key={event.id}
        href={event.link || "#"}
        target="_blank"
        rel="noopener noreferrer">
        <div className="mb-4 bg-gray-50 md:grid md:grid-cols-3 gap-4 p-4 rounded-xl border border-gray-200 hover:border-primary transition-all duration-300 group">
          <div className="col-span-1">
            <Image
              src={event.image}
              alt={event.title}
              width={4}
              height={100}
              className="w-full h-28 md:w-38 object-cover top-center rounded-lg"
            />
          </div>
          <div className="w-full col-span-2 pt-2">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-l font-semibold text-black group-hover:text-primary transition-colors duration-300 flex-1 pr-2">
                {event.title}
              </h4>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                  event.category
                )} flex-shrink-0`}>
                {event.category}
              </span>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    ))
  ) : (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Calendar className="w-16 h-16 text-gray-300 mb-4" />
      <p className="text-gray-500 font-montserrat text-lg">
        No upcoming events
      </p>
      <p className="text-gray-400 font-montserrat text-sm mt-2">
        Check back soon for new events
      </p>
    </div>
  )}
</div>

                    {/* CTA pinned bottom */}
                    <Link href="/events">
                      {/* <Button
                        className=" bg-primary text-white font-montserrat font-bold px-6 
                    md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                        View More Events
                      </Button> */}
                                             {/* <Button
                            variant="link"
                            size="lg"
                            className="mt-3 mx-3 underline font-semibold p-0 font-montserrat justify-start">
                             View More Events
                            <ArrowUpRight className="w-4 h-4 hover:ml-2" />
                          </Button> */}
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
