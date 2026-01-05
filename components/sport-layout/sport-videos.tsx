"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { ChevronLeft, ChevronRight, Play, Loader2 } from "lucide-react";

interface Video {
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
  _id?: string;
}

interface SportVideosProps {
  videos: Video[];
  sectionTitle?: string;
}

export default function SportVideos({
  videos,
  sectionTitle = "Latest Videos",
}: SportVideosProps) {
  const [hoveredVideoCard, setHoveredVideoCard] = useState<string | null>(null);
  const videoScrollContainerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const [videoTouchStart, setVideoTouchStart] = useState<number | null>(null);
  const [videoTouchEnd, setVideoTouchEnd] = useState<number | null>(null);
  const [videoIsDragging, setVideoIsDragging] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [loadingVideoId, setLoadingVideoId] = useState<string | null>(null);
  const [isVideoScrollableLeft, setIsVideoScrollableLeft] = useState(false);
  const [isVideoScrollableRight, setIsVideoScrollableRight] = useState(true);

  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    const normalizedPath = mediaPath.startsWith("/") ? mediaPath : `/${mediaPath}`;
    return `${baseUrl}${normalizedPath}`;
  };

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

  useEffect(() => {
    console.log("=== SPORT VIDEOS DEBUG ===");
    console.log("Videos:", videos);
    if (videos.length > 0) {
      console.log("First Video URL:", getMediaUrl(videos[0].videoUrl));
      console.log("First Thumbnail URL:", getMediaUrl(videos[0].thumbnailUrl || ""));
    }
    console.log("============================");
  }, [videos]);

  const handleVideoClick = async (videoId: string) => {
    console.log("Video clicked:", videoId);
    console.log("Currently playing:", playingVideoId);
    
    if (playingVideoId === videoId) {
      // Stop video
      setPlayingVideoId(null);
      setLoadingVideoId(null);
    } else {
      // Start loading
      setLoadingVideoId(videoId);
      setPlayingVideoId(videoId);
      
      // Try to play the video
      setTimeout(() => {
        const videoElement = videoRefs.current[videoId];
        if (videoElement) {
          videoElement.load();
          videoElement.play().catch(err => {
            console.error("Error playing video:", err);
            setLoadingVideoId(null);
          });
        }
      }, 100);
    }
  };

  const handleVideoCanPlay = (videoId: string) => {
    console.log("Video can play:", videoId);
    setLoadingVideoId(null);
  };

  const handleVideoError = (videoId: string, error: any) => {
    console.error("Video error for ID:", videoId);
    console.error("Error details:", error);
    setLoadingVideoId(null);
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

  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-primary-foreground">
      <div className="mx-auto">
        <AnimatedSection>
          <div className="flex justify-between items-start mb-10 md:mx-[2.4%] mx-[3.4%]">
            <h2 className="font-anton text-3xl text-foreground sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
              {sectionTitle}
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
                  <ChevronRight className="w-5 h-5 text-primary-foreground" />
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
                {videos.map((video, index) => {
                  const videoId = video._id || `video-${index}`;
                  const fullVideoUrl = getMediaUrl(video.videoUrl);
                  const fullThumbnailUrl = getMediaUrl(video.thumbnailUrl || "");
                  
                  return (
                    <div
                      key={videoId}
                      className="flex-shrink-0 w-[80vw] sm:w-[300px] md:w-[350px] lg:w-[380px] xl:w-[calc(25%-18px)] 2xl:w-[calc(25%-18px)] scroll-snap-align-start">
                      <div
                        className="relative group cursor-pointer transition-all duration-500 mb-4 
                h-[220px] sm:h-[250px] md:h-[280px]"
                        onClick={() => handleVideoClick(videoId)}
                        onMouseEnter={() => setHoveredVideoCard(videoId)}
                        onMouseLeave={() => setHoveredVideoCard(null)}
                        onTouchStart={(e) => e.stopPropagation()}>
                        <div className="relative w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                          {playingVideoId === videoId ? (
                            <>
                              <video
                                ref={(el) => (videoRefs.current[videoId] = el)}
                                src={fullVideoUrl}
                                controls
                                className="w-full h-full object-cover"
                                playsInline
                                preload="metadata"
                                onCanPlay={() => handleVideoCanPlay(videoId)}
                                onLoadStart={() => {
                                  console.log("Video load started:", videoId);
                                }}
                                onLoadedMetadata={() => {
                                  console.log("Video metadata loaded:", videoId);
                                }}
                                onLoadedData={() => {
                                  console.log("Video data loaded:", videoId);
                                }}
                                onError={(e) => handleVideoError(videoId, e)}
                              />
                              {loadingVideoId === videoId && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                  <Loader2 className="w-12 h-12 text-white animate-spin" />
                                </div>
                              )}
                            </>
                          ) : (
                            <>
                              {fullThumbnailUrl ? (
                                <img
                                  src={fullThumbnailUrl}
                                  alt={video.title}
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                  onError={(e) => {
                                    console.error("Thumbnail error:", e);
                                    console.error("Thumbnail URL:", fullThumbnailUrl);
                                  }}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-800">
                                  <Play className="w-16 h-16 text-white/50" />
                                </div>
                              )}

                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                              <div className="absolute inset-0 flex items-center justify-center">
                                <div
                                  className={`bg-white/90 rounded-full p-4 transition-all duration-500 ${
                                    hoveredVideoCard === videoId
                                      ? "scale-110 bg-white shadow-2xl"
                                      : "scale-100 hover:scale-105"
                                  }`}>
                                  <Play className="w-5 h-5 text-primary ml-1" />
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="px-2">
                        <div
                          className={`transform transition-all duration-500 ${
                            hoveredVideoCard === videoId
                              ? "translate-y-0 opacity-100"
                              : "translate-y-2 opacity-90"
                          }`}>
                          <h3 className="text-foreground text-xl font-black tracking-wide mb-1">
                            {video.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}