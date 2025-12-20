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
import {
  getHomeLayout,
  HeroImage,
  aboutSection,
  FeaturedVideoItem, getHomeEvents, getHomeNews
} from "@/utils/home-api";

export default function Component() {
  useEffect(() => {
    const fetchLayoutData = async () => {
      try {
        setIsLoadingLayout(true);
        const response = await getHomeLayout();

        if (response.status && response.data) {
          // Find the hero section
          const heroSection = response.data.sectionList.find(
            (section) => section.type === "hero"
          );

          if (heroSection && heroSection.heroImages.length > 0) {
            // Filter active hero images and sort by rank
            const activeHeroImages = heroSection.heroImages
              .filter((img) => img.isActive)
              .sort((a, b) => a.rank - b.rank);

            setHeroSlides(activeHeroImages);
          }

          const aboutSection = response.data.sectionList.find(
            (section) => section.type === "about"
          );

          if (aboutSection && aboutSection.aboutDetails) {
            setAboutSectionData(aboutSection.aboutDetails);
          }

          const featuredVideoSection = response.data.sectionList.find(
            (section) => section.type === "video_gallery"
          );

          if (featuredVideoSection && featuredVideoSection.videos) {
            setFeaturedVideos(featuredVideoSection.videos);
          }
          const rucMovementSection = response.data.sectionList.find(
            (s) => s.type === "ruc_movement"
          );

          if (rucMovementSection?.rucMovementDetails) {
            setJoinRucData(rucMovementSection.rucMovementDetails);
          }

       const events = await getHomeEvents();
      if (events && events.length > 0) {
        const formatted = events.map((ev) => ({
          id: ev._id,
          title: ev.name,
          excerpt: ev.description,
      date: `${formatDate(ev.eventStartDate)} - ${formatDate(ev.eventEndDate)}`,
          category: ev.eventType,
          image: ev.imageUrl,
          link: ev.pageurl,
          location: ev.venue,
        }));
        setEventItems(formatted);
      }


             const news = await getHomeNews();
      if (news && news.length > 0) {
        const formatted = news.map((ev) => ({
          id: ev._id,
          title: ev.name,
          excerpt: ev.description,
      date: `${formatDate(ev.newsStartDate)} - ${formatDate(ev.newsEndDate)}`,
          category: ev.newsType,
          image: ev.imageUrl,
          link: ev.pageurl,
          location: ev.venue,
        }));
        setNewsItems(formatted);
      }
  
        }
      } catch (error) {
        console.error("Error loading layout:", error);
        // You can set default/fallback hero slides here if needed
      } finally {
        setIsLoadingLayout(false);
      }
    };

    fetchLayoutData();
  }, []);

  const formatDate = (date: string) => {
  const d = new Date(date);
  return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
};

  // Hero Section State
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [heroSlides, setHeroSlides] = useState<HeroImage[]>([]);
  const [aboutSectionData, setAboutSectionData] = useState<aboutSection | null>(
    null
  );
  const [isLoadingLayout, setIsLoadingLayout] = useState(true);

  const renderAboutHeading = () => {
    if (!aboutSectionData) return null;
    const desc = aboutSectionData.description || "";
    const words = desc.split(" ");

    // Split description into 3 segments
    const totalSegments = 3;
    const perSegment = Math.ceil(words.length / totalSegments);

    const parts = [
      words.slice(0, perSegment).join(" "),
      words.slice(perSegment, perSegment * 2).join(" "),
      words.slice(perSegment * 2).join(" "),
    ];

    return (
      <>
        {parts[0]}{" "}
        {aboutSectionData.images?.[0] && (
          <span className="relative inline-block">
            <img
              src={getImageUrl(aboutSectionData.images[0].imageUrl)}
              alt={aboutSectionData.images[0].imageName}
              className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-full object-cover align-middle"
            />
          </span>
        )}{" "}
        {parts[1]}{" "}
        {aboutSectionData.images?.[1] && (
          <span className="relative inline-block">
            <img
              src={getImageUrl(aboutSectionData.images[1].imageUrl)}
              alt={aboutSectionData.images[1].imageName}
              className="inline-block w-28 h-12 sm:w-28 sm:h-14 md:w-28 md:h-12 rounded-3xl object-cover align-middle"
            />
          </span>
        )}{" "}
        {parts[2]}
      </>
    );
  };

  // Video section
  const [hoveredVideoCard, setHoveredVideoCard] = useState<string | null>(null);
  const videoScrollContainerRef = useRef<HTMLDivElement>(null);
  const [featuredVideos, setFeaturedVideos] = useState<FeaturedVideoItem[]>([]);

  const [videoTouchStart, setVideoTouchStart] = useState<number | null>(null);
  const [videoTouchEnd, setVideoTouchEnd] = useState<number | null>(null);
  const [videoIsDragging, setVideoIsDragging] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [isVideoScrollableLeft, setIsVideoScrollableLeft] = useState(false);
  const [isVideoScrollableRight, setIsVideoScrollableRight] = useState(true);

  const checkVideoScrollButtons = () => {
    if (!videoScrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } =
      videoScrollContainerRef.current;

    setIsVideoScrollableLeft(scrollLeft > 0);
    setIsVideoScrollableRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const container = videoScrollContainerRef.current;
    if (!container) return;

    checkVideoScrollButtons();
    container.addEventListener("scroll", checkVideoScrollButtons);

    return () =>
      container.removeEventListener("scroll", checkVideoScrollButtons);
  }, []);

  const handleVideoClick = (videoId) => {
    setPlayingVideoId(playingVideoId === videoId ? null : videoId);
  };

  const getVideoScrollAmount = () => {
    if (videoScrollContainerRef.current) {
      const containerWidth = videoScrollContainerRef.current.clientWidth;
      if (window.innerWidth >= 1024) {
        return containerWidth / 4;
      } else if (window.innerWidth >= 768) {
        return containerWidth / 2.5;
      } else {
        return containerWidth / 1.2;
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
      });
      setTimeout(checkVideoScrollButtons, 300);
    }
  };

  const scrollVideoRight = () => {
    if (videoScrollContainerRef.current) {
      const scrollAmount = getVideoScrollAmount();
      videoScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkVideoScrollButtons, 300);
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

  // join RUC section
  const [joinRucData, setJoinRucData] = useState<any>(null);

  // Events and News - Events now have horizontal scroll, News have vertical list
  const [eventItems, setEventItems] = useState<any[]>([]);
  const [hoveredEventCard, setHoveredEventCard] = useState(null);
  const eventScrollContainerRef = useRef(null);
  const [eventTouchStart, setEventTouchStart] = useState(null);
  const [eventTouchEnd, setEventTouchEnd] = useState(null);
  const [eventIsDragging, setEventIsDragging] = useState(false);
  const [isEventScrollableLeft, setIsEventScrollableLeft] = useState(false);
  const [isEventScrollableRight, setIsEventScrollableRight] = useState(true);
useEffect(() => {
  setTimeout(() => {
    checkEventScrollButtons();
  }, 200);
}, [eventItems]);

  const checkEventScrollButtons = () => {
    if (!eventScrollContainerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } =
      eventScrollContainerRef.current;

    setIsEventScrollableLeft(scrollLeft > 0);
    setIsEventScrollableRight(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const container = eventScrollContainerRef.current;
    if (!container) return;

    checkEventScrollButtons();
    container.addEventListener("scroll", checkEventScrollButtons);

    return () =>
      container.removeEventListener("scroll", checkEventScrollButtons);
  }, []);

  const [newsItems, setNewsItems] = useState<any[]>([]);
  // News items - previously upcomingEvents
  // const newsItems = [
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
  //   {
  //     id: 3,
  //     title: "Esports",
  //     date: "October 7–15, 2025",
  //     location: "Coimbatore",
  //     category: "Tournament",
  //     image: "/images/47444.jpg",
  //     link: "/esports",
  //   },
  // ];

  const getEventScrollAmount = () => {
    if (eventScrollContainerRef.current) {
      const containerWidth = eventScrollContainerRef.current.clientWidth;
      if (window.innerWidth >= 1024) {
        return containerWidth / 3;
      } else if (window.innerWidth >= 768) {
        return containerWidth / 2;
      } else {
        return containerWidth / 1.2;
      }
    }
    return 300;
  };

  const scrollEventLeft = () => {
    if (eventScrollContainerRef.current) {
      const scrollAmount = getEventScrollAmount();
      eventScrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkEventScrollButtons, 300);
    }
  };

  const scrollEventRight = () => {
    if (eventScrollContainerRef.current) {
      const scrollAmount = getEventScrollAmount();
      eventScrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkEventScrollButtons, 300);
    }
  };

  const handleEventTouchStart = (e) => {
    setEventIsDragging(true);
    setEventTouchEnd(null);
    setEventTouchStart(e.targetTouches[0].clientX);
  };

  const handleEventTouchMove = (e) => {
    if (!eventIsDragging) return;
    setEventTouchEnd(e.targetTouches[0].clientX);
  };

  const handleEventTouchEnd = () => {
    if (!eventTouchStart || !eventTouchEnd) return;

    const distance = eventTouchStart - eventTouchEnd;
    if (distance > 30) scrollEventRight();
    else if (distance < -30) scrollEventLeft();

    setEventTouchStart(null);
    setEventTouchEnd(null);
  };

  const handleEventTouchCancel = () => {
    setEventIsDragging(false);
    setEventTouchStart(null);
    setEventTouchEnd(null);
  };

  const getCategoryColor = (category) => {
    const colors = {
      sports: "bg-purple-100 text-purple-800",
      events: "bg-green-100 text-green-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  // Hero slider auto-play
  useEffect(() => {
    if (heroSlides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === heroSlides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // Helper function to get image URL with base path
  const getImageUrl = (imagePath: string) => {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
    return imagePath.startsWith("http") ? imagePath : `${baseUrl}/${imagePath}`;
  };

  // Helper function to split heading into words
  const splitHeading = (heading: string) => {
    const words = heading.split(" ");
    if (words.length === 1) return [heading];
    if (words.length === 2) return words;

    const third = Math.ceil(words.length / 3);
    return [
      words.slice(0, third).join(" "),
      words.slice(third, third * 2).join(" "),
      words.slice(third * 2).join(" "),
    ].filter(Boolean);
  };

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <MegaMenuHeader />
      <main className="flex-1">
        {/* Hero Section with Dynamic Content */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          {isLoadingLayout ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="text-white text-xl">Loading...</div>
            </div>
          ) : heroSlides.length > 0 ? (
            <>
              {heroSlides.map((slide, index) => (
                <div
                  key={slide._id}
                  className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                    index === currentImageIndex ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    backgroundImage: `url('${getImageUrl(
                      slide.desktopImage
                    )}')`,
                  }}
                />
              ))}

              <div className="absolute inset-0 bg-black/40" />

              <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                <AnimatedSection key={`title-${currentImageIndex}`}>
                  <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
                    {splitHeading(heroSlides[currentImageIndex].heading).map(
                      (word, idx, arr) => (
                        <span
                          key={idx}
                          className={
                            idx === Math.floor(arr.length / 2)
                              ? "outline-text"
                              : "text-white"
                          }>
                          {word}
                        </span>
                      )
                    )}
                  </h1>
                </AnimatedSection>

                <AnimatedSection delay={0.2} key={`desc-${currentImageIndex}`}>
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 py-5">
                    {heroSlides[currentImageIndex].subheading}
                  </p>
                </AnimatedSection>

                <AnimatedSection
                  delay={0.4}
                  key={`buttons-${currentImageIndex}`}>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {heroSlides[currentImageIndex].primaryButtonText && (
                      <Link
                        href={
                          heroSlides[currentImageIndex].primaryButtonLink || "#"
                        }>
                        <Button
                          size="lg"
                          className="w-full md:w-auto bg-primary text-white font-semibold px-8 py-3 text-lg font-montserrat">
                          {heroSlides[currentImageIndex].primaryButtonText}
                        </Button>
                      </Link>
                    )}

                    {heroSlides[currentImageIndex].secondaryButtonText && (
                      <Link
                        href={
                          heroSlides[currentImageIndex].secondaryButtonLink ||
                          "#"
                        }>
                        <Button
                          size="lg"
                          variant="outline"
                          className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                          {heroSlides[currentImageIndex].secondaryButtonText}
                        </Button>
                      </Link>
                    )}

                    {heroSlides[currentImageIndex].tertiaryButtonText && (
                      <Link
                        href={
                          heroSlides[currentImageIndex].tertiaryButtonLink ||
                          "#"
                        }>
                        <Button
                          size="lg"
                          variant="outline"
                          className="w-full md:w-auto border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                          {heroSlides[currentImageIndex].tertiaryButtonText}
                        </Button>
                      </Link>
                    )}
                  </div>
                </AnimatedSection>
              </div>

              {heroSlides.length > 1 && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex
                          ? "bg-white w-8"
                          : "bg-white/50 hover:bg-white/75"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-700 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-4xl font-anton mb-4">Welcome</h1>
                <p className="text-xl">No hero content available</p>
              </div>
            </div>
          )}
        </section>

        {/* About RUC Section */}
        <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
            <div className="container mx-auto px-4 max-w-5xl text-center">
              <div className="inline-block mb-8"></div>

              <div className="relative mb-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black font-anton font-medium leading-normal md:!leading-[78px]">
                  {renderAboutHeading()}
                </h2>
              </div>

              <Link href={aboutSectionData?.primaryButtonLink || "#"}>
                <Button
                  size="lg"
                  className="bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                  {aboutSectionData?.primaryButtonText || "Learn More"}
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </section>

        {/* Featured Videos & Stories */}
        <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <div className="mx-auto">
            <AnimatedSection>
              <div className="flex justify-between items-start mb-10 md:mx-[2.4%] mx-[3.4%]">
                <h2 className="font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                  Featured Videos & Stories
                </h2>

                {(isVideoScrollableLeft || isVideoScrollableRight) && (
                  <div className="flex gap-3">
                    <Button
                      onClick={scrollVideoLeft}
                      disabled={!isVideoScrollableLeft}
                      className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                        !isVideoScrollableLeft
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                      aria-label="Previous videos">
                      <ChevronLeft className="w-5 h-5 text-foreground" />
                    </Button>
                    <Button
                      onClick={scrollVideoRight}
                      disabled={!isVideoScrollableRight}
                      className={`bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm ${
                        !isVideoScrollableRight
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                      aria-label="Next videos">
                      <ChevronRight className="w-5 h-5 text-white" />
                    </Button>
                  </div>
                )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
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
                      if (
                        !videoTouchStart ||
                        !videoTouchEnd ||
                        !videoIsDragging
                      ) {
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
                    {featuredVideos.map((video) => (
                      <div
                        key={video._id}
                        className="flex-shrink-0 w-[80vw] sm:w-[300px] md:w-[350px] lg:w-[380px] xl:w-[calc(25%-18px)] 2xl:w-[calc(25%-18px)] scroll-snap-align-start">
                        <div
                          className="relative group cursor-pointer transition-all duration-500 mb-4 
                  h-[220px] sm:h-[250px] md:h-[280px]"
                          onClick={() => handleVideoClick(video._id)}
                          onMouseEnter={() =>
                            setHoveredVideoCard(video._id.toString())
                          }
                          onMouseLeave={() => setHoveredVideoCard(null)}
                          onTouchStart={(e) => e.stopPropagation()}>
                          <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                            {playingVideoId === video._id ? (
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
                                  src={video.thumbnailUrl}
                                  alt={video.title}
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div
                                    className={`bg-white/90 rounded-full p-4 transition-all duration-500 ${
                                      hoveredVideoCard === String(video?._id)

                                        ? "scale-110 bg-white shadow-2xl"
                                        : "scale-100 hover:scale-105"
                                    }`}>
                                    <Play className="w-5 h-5 text-primary ml-1" />
                                  </div>
                                </div>
                              </>
                            )}

                            <div
                              className={`absolute inset-0 rounded-2xl  transition-all duration-300 `}
                            />
                          </div>
                        </div>

                        <div className="px-2">
                          <div
                            className={`transform transition-all duration-500 ${
                              hoveredVideoCard === String(video?._id)
                                ? "translate-y-0 opacity-100"
                                : "translate-y-2 opacity-90"
                            }`}>
                            <h3 className="text-black text-xl font-black tracking-wide mb-1">
                              {video.title}
                            </h3>

                            <div className="text-black font-medium mb-1">
                              {video.subTitle}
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
        <section className="md:px-[2.4%] px-[3.4%] bg-white">
          <div
            className="relative bg-cover bg-center bg-no-repeat rounded-xl overflow-hidden"
            style={{
              backgroundImage: `url(${joinRucData?.backgroundImage})`,
            }}>
            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 w-full h-full flex items-center py-20">
              <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 lg:px-16">
                <AnimatedSection>
                  <div className="flex flex-col justify-center space-y-8 lg:pr-8">
                    <h2 className="font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                      {joinRucData?.heading}
                    </h2>
                    <p className="text-sm md:text-base lg:text-lg font-montserrat text-gray-200 mb-8">
                      {joinRucData?.subheading}
                    </p>

                    <Link href={joinRucData?.mainButtonLink || "#"}>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                        {joinRucData?.mainButtonLabel}
                      </Button>
                    </Link>
                  </div>
                </AnimatedSection>

                <div className="flex flex-col justify-center space-y-6 lg:pl-8">
                  {joinRucData?.cards?.map((item, index) => (
                    <AnimatedSection key={index} delay={0.2 * index}>
                      <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 flex gap-6 hover:bg-white hover:shadow-2xl transition-all duration-100 transform hover:scale-[1.02] cursor-pointer group border border-white/20">
                        <div className="flex-1 min-w-0 flex md:flex-row flex-col justify-between md:gap-6 gap-3 md:items-center items-start ">
                          <div>
                            <h3 className="text-black text-xl font-black tracking-wide mb-1">
                              {item.title}
                            </h3>
                            <p className="text-black text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                              {item.description}
                            </p>
                          </div>

                          <Link href={item.buttonLink}>
                            <Button
                              variant="link"
                              size="lg"
                              className="underline font-semibold p-0 font-montserrat justify-start">
                              {item.buttonLabel}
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

        {/* Events and News - Layouts Switched */}
        <section className="py-16 bg-white" id="eventsandnews">
          <div className="max-w-8xl container mx-auto px-4">
            <AnimatedSection>
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                  Events & News
                </h2>
                <div className="max-w-2xl mx-auto px-5">
                  <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black/80 max-w-2xl mx-auto">
                    Stay updated with the latest events, tournaments, and news
                    in the world of sports
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-8">
                {/* Events Section - Now with horizontal scroll */}
                <div className="lg:col-span-1 flex flex-col bg-primary/20 rounded-xl p-4 shadow lg:sticky lg:top-2">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-black font-montserrat">
                      Latest Events
                    </h3>

                    <div className="flex gap-2">
                      <Button
                        onClick={scrollEventLeft}
                        disabled={!isEventScrollableLeft}
                        className="bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                        aria-label="Previous events">
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </Button>
                      <Button
                        onClick={scrollEventRight}
                        disabled={!isEventScrollableRight}
                        className="bg-primary rounded-full p-3 transition-all duration-200 hover:scale-110 shadow-sm"
                        aria-label="Next events">
                        <ChevronRight className="w-5 h-5 text-white" />
                      </Button>
                    </div>
                  </div>

                  <div className="relative overflow-hidden">
                    <div
                      ref={eventScrollContainerRef}
                      className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                        scrollSnapType: "x mandatory",
                        WebkitOverflowScrolling: "touch",
                      }}
                      onTouchStart={handleEventTouchStart}
                      onTouchMove={handleEventTouchMove}
                      onTouchEnd={handleEventTouchEnd}
                      onTouchCancel={handleEventTouchCancel}>
                      {eventItems.map((event) => (
                        <div
                          key={event.id}
                          className="relative flex-shrink-0 group cursor-pointer flex flex-col w-full "
                          style={{ scrollSnapAlign: "start" }}
                          onMouseEnter={() =>
                            setHoveredEventCard(event.id.toString())
                          }
                          onMouseLeave={() => setHoveredEventCard(null)}
                          onTouchStart={(e) => e.stopPropagation()}>
                          <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 transition-all duration-500 flex flex-col h-full">
                            <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
                              <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                              <div className="absolute top-4 left-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                                    event.category
                                  )}`}>
                                  {event.category}
                                </span>
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <div className="p-4 flex flex-col flex-grow">
                              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>{event.date}</span>
                                </div>
                              </div>

                              <h4 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                                {event.title}
                              </h4>

                              <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                                {event.excerpt}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* News Section - Now with vertical list */}
                <div className="lg:col-span-1 flex flex-col bg-primary/20 rounded-xl p-4 shadow">
                  <div className=" h-full flex flex-col">
                    <h3 className="text-2xl font-bold text-black mb-6">
                      Latest News
                    </h3>

                    <div className="space-y-4 overflow-y-auto flex-1">
                      {newsItems.length > 0 ? (
                        newsItems.map((news) => (
                          <Link
                            key={news.id}
                            href={news.link || "#"}
                            target="_blank"
                            rel="noopener noreferrer">
                            <div className="mb-4 bg-gray-50 md:grid md:grid-cols-3 gap-4 p-4 rounded-xl border border-gray-200 hover:border-primary transition-all duration-300 group">
                              <div className="col-span-1">
                                <Image
                                  src={news.image}
                                  alt={news.title}
                                  width={4}
                                  height={100}
                                  className="w-full h-28 md:w-38 object-cover top-center rounded-lg"
                                />
                              </div>
                              <div className="w-full col-span-2 pt-2">
                                <div className="flex items-start justify-between mb-2">
                                  <h4 className="text-l font-semibold text-black group-hover:text-primary transition-colors duration-300 flex-1 pr-2">
                                    {news.title}
                                  </h4>
                                  <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                                      news.category
                                    )} flex-shrink-0`}>
                                    {news.category}
                                  </span>
                                </div>
                                <div className="space-y-2 text-sm text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    <span>{news.date}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 flex items-center justify-center">
                                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    </div>
                                    <span>{news.location}</span>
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
                            No news available
                          </p>
                          <p className="text-gray-400 font-montserrat text-sm mt-2">
                            Check back soon for new updates
                          </p>
                        </div>
                      )}
                    </div>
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