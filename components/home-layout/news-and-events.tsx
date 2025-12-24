"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

interface EventsAndNewsProps {
  eventItems: any[];
  newsItems: any[];
}

export default function EventsAndNews({ eventItems, newsItems }: EventsAndNewsProps) {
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

  return (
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
            {/* Events Section - Horizontal scroll */}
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
                            src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${event.image}`} 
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

            {/* News Section - Vertical list */}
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
                              src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${news.image}`} 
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
  );
}