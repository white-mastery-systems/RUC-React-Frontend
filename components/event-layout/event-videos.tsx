"use client";

import React from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Video {
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number;
  rank: number;
  _id: string;
}

interface EventVideosProps {
  videos: Video[];
  sectionTitle?: string;
}

export default function EventVideos({
  videos,
  sectionTitle = "Latest Videos",
}: EventVideosProps) {
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  React.useEffect(() => {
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
    <section id="videos" className="w-full pb-12 md:pb-16 lg:pb-28 bg-white">
      <div className="container px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {sectionTitle}
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollPrev()}
                  disabled={!canScrollPrev}
                  className="h-8 w-8 rounded-full border border-border/30 text-black 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => carouselApi?.scrollNext()}
                  disabled={!canScrollNext}
                  className="h-8 w-8 rounded-full border border-border/30 text-black hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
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
              {videos.map((video, index) => {
                const videoUrl = getMediaUrl(video.videoUrl);
                const thumbnailUrl = getMediaUrl(video.thumbnailUrl);

                return (
                  <CarouselItem
                    key={video._id}
                    className={`${
                      index === videos.length - 1
                        ? "pr-2 md:pr-4 pl-2 md:pl-4"
                        : "pl-2 md:pl-4"
                    } basis-[80%] sm:basis-1/2 lg:basis-1/3 flex`}>
                    <Card className="group bg-black/80 backdrop-blur-md border border-white/20 text-card-foreground rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                      <div className="relative aspect-video overflow-hidden bg-gray-900">
                        {videoUrl ? (
                          <video
                            src={videoUrl}
                            poster={thumbnailUrl}
                            className="w-full h-full object-cover"
                            controls
                            preload="metadata"
                            controlsList="nodownload"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-800">
                            <p className="text-white text-sm">Video not available</p>
                          </div>
                        )}
                      </div>
                      <CardHeader className="pb-2 md:pb-3 px-4 md:px-6 pt-2 md:pt-3">
                        <CardTitle className="text-md md:text-lg font-montserrat text-white">
                          {video.title}
                        </CardTitle>
                        {video.duration && (
                          <p className="text-sm text-white/70 font-montserrat">
                            Duration: {video.duration} min
                          </p>
                        )}
                      </CardHeader>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </AnimatedSection>
      </div>
    </section>
  );
}