"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { axiosInstance } from "@/utils/axiosInstance";
import {
  Loader2,
  CalendarDays,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Share2,
  Play,
  Pause,
  Download,
  Maximize,
  ArrowLeft,
  VideoOff,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface GalleryDetail {
  _id: string;
  title: string;
  description?: string;
  galleryType: string;
  date?: string;
  location?: string;
  images: { id: number; url: string; title?: string }[];
  videos: { id: number; url: string }[];
}

export default function GalleryDetailPage({ id }: { id: string }) {
  const router = useRouter();
  const [galleryDetail, setGalleryDetail] = useState<GalleryDetail | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"images" | "videos">("images");
  const [selectedMedia, setSelectedMedia] = useState<{
    url: string;
    type: "image" | "video";
    index: number;
  } | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideshowInterval, setSlideshowInterval] = useState<NodeJS.Timeout | null>(null);
  const [videoErrors, setVideoErrors] = useState<Set<number>>(new Set());

  const [displayedImagesCount, setDisplayedImagesCount] = useState(10);
  const [displayedVideosCount, setDisplayedVideosCount] = useState(10);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  // Fetch API
  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);

      try {
        const res = await axiosInstance.get(`/web/gallery/${id}`);

        if (res.data?.status) {
          const api = res.data.data;

          const processedVideos = api.videos?.map((vid: any, index: number) => {
            const finalUrl = vid.videoUrl?.startsWith('http') 
              ? vid.videoUrl 
              : vid.videoUrl?.startsWith('/') 
                ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${vid.videoUrl}`
                : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${vid.videoUrl}`;
            
            console.log(`Video ${index}:`, {
              original: vid.videoUrl,
              final: finalUrl
            });

            return {
              id: index,
              url: finalUrl,
            };
          }) || [];

          console.log("Processed videos:", processedVideos);
          console.log("======================");

          setGalleryDetail({
            _id: api._id,
            title: api.title,
            description: api.description,
            galleryType: api.galleryType,
            location: api.location || "",
            date: new Intl.DateTimeFormat("en-GB")
              .format(new Date(api.createdAt))
              .replace(/\//g, "-"),

            images:
              api.imageUrls?.map((img: any, index: number) => ({
                id: index,
                url: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${img.imageUrl}`,
                title: api.title,
              })) || [],

            videos: processedVideos,
          });
        } else {
          setGalleryDetail(null);
        }
      } catch (err) {
        console.error("Gallery Details Error:", err);
        setGalleryDetail(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  useEffect(() => {
    setZoomLevel(1);
  }, [selectedMedia]);

  useEffect(() => {
    setDisplayedImagesCount(10);
    setDisplayedVideosCount(10);
  }, [activeTab]);

  const loadMoreItems = useCallback(() => {
    if (!galleryDetail || isLoadingMore) return;

    setIsLoadingMore(true);

    setTimeout(() => {
      if (activeTab === "images") {
        setDisplayedImagesCount((prev) => prev + 10);
      } else {
        setDisplayedVideosCount((prev) => prev + 10);
      }
      setIsLoadingMore(false);
    }, 600);
  }, [galleryDetail, activeTab, isLoadingMore]);

  useEffect(() => {
    if (!galleryDetail) return;

    observerRef.current = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry.isIntersecting) return;

      if (activeTab === "images") {
        if (displayedImagesCount >= galleryDetail.images.length) return;
      } else {
        if (displayedVideosCount >= galleryDetail.videos.length) return;
      }

      loadMoreItems();
    });

    if (loadMoreRef.current) observerRef.current.observe(loadMoreRef.current);

    return () => {
      if (observerRef.current && loadMoreRef.current) {
        observerRef.current.unobserve(loadMoreRef.current);
      }
    };
  }, [galleryDetail, activeTab, displayedImagesCount, displayedVideosCount, loadMoreItems]);

  // Lightbox functions
  const getCurrentItems = useCallback(() => {
    if (!galleryDetail) return [];
    return activeTab === "images" ? galleryDetail.images : galleryDetail.videos;
  }, [galleryDetail, activeTab]);

  const handlePrevious = useCallback(() => {
    if (!selectedMedia || !galleryDetail) return;
    const items = getCurrentItems();
    const newIndex = selectedMedia.index > 0 ? selectedMedia.index - 1 : items.length - 1;
    const item = items[newIndex];
    
    setSelectedMedia({
      url: item.url,
      type: activeTab === "images" ? "image" : "video",
      index: newIndex,
    });
    setZoomLevel(1);
  }, [selectedMedia, galleryDetail, getCurrentItems, activeTab]);

  const handleNext = useCallback(() => {
    if (!selectedMedia || !galleryDetail) return;
    const items = getCurrentItems();
    const newIndex = selectedMedia.index < items.length - 1 ? selectedMedia.index + 1 : 0;
    const item = items[newIndex];
    
    setSelectedMedia({
      url: item.url,
      type: activeTab === "images" ? "image" : "video",
      index: newIndex,
    });
    setZoomLevel(1);
  }, [selectedMedia, galleryDetail, getCurrentItems, activeTab]);

  const handleZoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(prev - 0.5, 0.5));
  }, []);

  const handleShare = async () => {
    if (!selectedMedia) return;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: galleryDetail?.title || "Gallery Image",
          text: `Check out this ${selectedMedia.type} from ${galleryDetail?.title}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const handleDownload = async () => {
    if (!selectedMedia) return;
    
    try {
      const response = await fetch(selectedMedia.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${galleryDetail?.title || "media"}-${selectedMedia.index + 1}.${selectedMedia.type === "image" ? "jpg" : "mp4"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      const link = document.createElement("a");
      link.href = selectedMedia.url;
      link.download = `${galleryDetail?.title || "media"}-${selectedMedia.index + 1}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const closeLightbox = useCallback(() => {
    setSelectedMedia(null);
    setZoomLevel(1);
    if (slideshowInterval) {
      clearInterval(slideshowInterval);
      setSlideshowInterval(null);
    }
    setIsPlaying(false);
  }, [slideshowInterval]);

  const toggleSlideshow = useCallback(() => {
    if (isPlaying) {
      if (slideshowInterval) {
        clearInterval(slideshowInterval);
        setSlideshowInterval(null);
      }
      setIsPlaying(false);
    } else {
      const interval = setInterval(() => {
        handleNext();
      }, 3000);
      setSlideshowInterval(interval);
      setIsPlaying(true);
    }
  }, [isPlaying, slideshowInterval, handleNext]);

  const handleVideoError = useCallback((videoId: number) => {
    setVideoErrors(prev => new Set(prev).add(videoId));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedMedia) return;

      switch (e.key) {
        case "Escape":
          closeLightbox();
          break;
        case "ArrowLeft":
          handlePrevious();
          break;
        case "ArrowRight":
          handleNext();
          break;
        case "+":
        case "=":
          handleZoomIn();
          break;
        case "-":
          handleZoomOut();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMedia, closeLightbox, handlePrevious, handleNext, handleZoomIn, handleZoomOut]);

  // Cleanup slideshow on unmount
  useEffect(() => {
    return () => {
      if (slideshowInterval) {
        clearInterval(slideshowInterval);
      }
    };
  }, [slideshowInterval]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-[100dvh]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!galleryDetail) {
    return (
      <div className="flex flex-col min-h-[100dvh]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Gallery not found.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const displayedImages = galleryDetail.images.slice(0, displayedImagesCount);
  const displayedVideos = galleryDetail.videos.slice(0, displayedVideosCount);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />

      <main className="flex-1">
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <AnimatedSection>
              <div className="space-y-6">
                {/* HEADER */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => router.back()}
                      className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                      title="Go Back">
                      <ArrowLeft className="w-5 h-5" />
                      <span className="text-sm font-medium">Back</span>
                    </button>
                    
                    <div className="inline-block bg-primary text-white px-4 py-1 rounded-full">
                      {galleryDetail.galleryType}
                    </div>
                  </div>

                  <h1 className="font-anton text-4xl text-black">
                    {galleryDetail.title}
                  </h1>

                  <p className="flex items-center gap-2 text-gray-600">
                    <CalendarDays className="w-5 h-5 text-primary" />
                    {galleryDetail.date}
                  </p>
                  {galleryDetail.location && (
                    <p className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-5 h-5 text-primary" />
                      {galleryDetail.location}
                    </p>
                  )}
                </div>

                {/* TABS */}
                <div className="flex gap-4 bg-gradient-to-l from-primary to-[#101131] p-4 rounded-xl shadow">
                  <button
                    onClick={() => setActiveTab("images")}
                    className={`px-4 py-2 rounded transition-colors font-bold ${
                      activeTab === "images"
                        ? "bg-white text-primary"
                        : "bg-white/20 border border-white/40 text-white"
                    }`}>
                    Images ({galleryDetail.images.length})
                  </button>

                  <button
                    onClick={() => setActiveTab("videos")}
                    className={`px-4 py-2 rounded transition-colors font-bold ${
                      activeTab === "videos"
                        ? "bg-white text-primary"
                        : "bg-white/20 border border-white/40 text-white"
                    }`}>
                    Videos ({galleryDetail.videos.length})
                  </button>
                </div>

                {/* IMAGES */}
                {activeTab === "images" && (
                  <>
                    {displayedImages.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="text-gray-500">No images available</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {displayedImages.map((img, index) => (
                          <div
                            key={img.id}
                            className="cursor-pointer group relative overflow-hidden rounded-lg"
                            onClick={() =>
                              setSelectedMedia({ url: img.url, type: "image", index })
                            }>
                            <img
                              src={img.url}
                              alt={img.title || `Image ${index + 1}`}
                              className="w-full h-40 object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                              <Maximize className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div ref={loadMoreRef} className="py-6 text-center">
                      {isLoadingMore && (
                        <Loader2 className="w-6 h-6 text-primary animate-spin mx-auto" />
                      )}
                    </div>
                  </>
                )}

                {/* VIDEOS */}
                {activeTab === "videos" && (
                  <>
                    {displayedVideos.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="text-gray-500">No videos available</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {displayedVideos.map((vid, index) => (
                          <div
                            key={vid.id}
                            onClick={() => {
                              if (!videoErrors.has(vid.id)) {
                                setSelectedMedia({ url: vid.url, type: "video", index });
                              }
                            }}
                            className={`group relative overflow-hidden rounded-lg bg-gray-900 ${
                              videoErrors.has(vid.id) ? 'cursor-not-allowed' : 'cursor-pointer'
                            }`}>
                            {videoErrors.has(vid.id) ? (
                              <div className="w-full h-48 flex flex-col items-center justify-center bg-gray-800">
                                <VideoOff className="w-12 h-12 text-gray-500 mb-2" />
                                <p className="text-gray-400 text-sm">Video unavailable</p>
                              </div>
                            ) : (
                              <>
<video
  src={vid.url}
  className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
  preload="auto"        // IMPORTANT (not metadata)
  muted
  playsInline
  onLoadedData={(e) => {
    // 👇 force browser to a visible frame
    e.currentTarget.currentTime = 2.5;
  }}
  onMouseEnter={(e) => {
    e.currentTarget.play().catch(() => {});
  }}
  onMouseLeave={(e) => {
    e.currentTarget.pause();
    e.currentTarget.currentTime = 2.5;
  }}
  onError={() => handleVideoError(vid.id)}
/>


                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                                  <div className="bg-white/20 rounded-full p-4 backdrop-blur-sm">
                                    <Play className="w-12 h-12 text-white" fill="white" />
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div ref={loadMoreRef} className="py-6 text-center">
                      {isLoadingMore && (
                        <Loader2 className="w-6 h-6 text-primary animate-spin mx-auto" />
                      )}
                    </div>
                  </>
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* ENHANCED LIGHTBOX */}
      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}>
          
          {/* Top Controls */}
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent z-10">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="text-white">
                <p className="text-sm opacity-75">
                  {selectedMedia.index + 1} / {getCurrentItems().length}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Slideshow (only for images) */}
                {selectedMedia.type === "image" && (
                  <button
                    onClick={toggleSlideshow}
                    className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    title={isPlaying ? "Pause Slideshow" : "Start Slideshow"}>
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white" />
                    )}
                  </button>
                )}
                
                {/* Zoom Controls (only for images) */}
                {selectedMedia.type === "image" && (
                  <>
                    <button
                      onClick={handleZoomOut}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                      title="Zoom Out (-)">
                      <ZoomOut className="w-5 h-5 text-white" />
                    </button>
                    
                    <span className="text-white text-sm px-2">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    
                    <button
                      onClick={handleZoomIn}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                      title="Zoom In (+)">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </button>
                  </>
                )}
                
                {/* Share */}
                <button
                  onClick={handleShare}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  title="Share">
                  <Share2 className="w-5 h-5 text-white" />
                </button>
                
                {/* Download */}
                <button
                  onClick={handleDownload}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  title="Download">
                  <Download className="w-5 h-5 text-white" />
                </button>
                
                {/* Close */}
                <button
                  onClick={closeLightbox}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  title="Close (Esc)">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            title="Previous (←)">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            title="Next (→)">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Media Content */}
          <div className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center overflow-hidden">
            {selectedMedia.type === "image" ? (
              <img
                ref={imageRef}
                src={selectedMedia.url}
                alt={`Gallery image ${selectedMedia.index + 1}`}
                className="max-w-full max-h-[90vh] object-contain transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel})` }}
              />
            ) : (
              <video
                key={selectedMedia.url}
                src={selectedMedia.url}
                autoPlay
                controls
                className="max-w-[90vw] max-h-[90vh]"
                controlsList="nodownload"
                onError={(e) => {
                  console.error("Lightbox video error:", selectedMedia.url);
                }}
              />
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}