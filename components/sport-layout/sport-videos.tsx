"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface Video {
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
}

interface SportVideosProps {
  videos: Video[];
  sectionTitle?: string;
}

export default function SportVideos({
  videos,
  sectionTitle = "Latest Videos",
}: SportVideosProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  // Update scroll states
  useEffect(() => {
    if (!carouselApi) return;

    const updateScrollState = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };

    updateScrollState();
    carouselApi.on("select", updateScrollState);
    carouselApi.on("reInit", updateScrollState);

    return () => {
      carouselApi.off("select", updateScrollState);
      carouselApi.off("reInit", updateScrollState);
    };
  }, [carouselApi]);

  if (!videos || videos.length === 0) return null;

  return (
    <section
      id="videos"
      className="w-full pb-12 md:pb-16 lg:pb-28 xl:pb-36 bg-primary-foreground">
      <div className="container px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {sectionTitle}
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollPrev()}
                  disabled={!canScrollPrev}
                  className="h-8 w-8 rounded-full border border-border/30 text-foreground 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollNext()}
                  disabled={!canScrollNext}
                  className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setCarouselApi}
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
                  <Card className="group bg-white backdrop-blur-md border border-white/20 text-card-foreground rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div className="relative aspect-video overflow-hidden bg-gray-900">
                      {video.videoUrl ? (
                        <video
                          src={getMediaUrl(video.videoUrl)}
                          poster={video.thumbnailUrl ? getMediaUrl(video.thumbnailUrl) : undefined}
                          className="w-full h-full object-cover"
                          controls
                          preload="metadata"
                          controlsList="nodownload"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white">
                          <p>No video available</p>
                        </div>
                      )}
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
        </AnimatedSection>
      </div>
    </section>
  );
}