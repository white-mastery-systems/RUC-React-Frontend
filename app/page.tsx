"use client";

import Footer from "./footer/page";
import React, { useEffect, useState } from "react";
import { MegaMenuHeader } from "./components/megaheader/MegaMenuHeader";
import {
  getHomeLayout,
  HeroImage,
  aboutSection,
  FeaturedVideoItem,
  PosterCard,
  Photo,
  getHomeEvents,
  getHomeNews,
} from "@/utils/home-api";
import HeroBanner from "@/components/home-layout/hero-banner";
import AboutSection from "@/components/home-layout/about-section";
import FeaturedVideos from "@/components/home-layout/featured-videos";
import JoinRucMovement from "@/components/home-layout/join-ruc-moment";
import EventsAndNews from "@/components/home-layout/news-and-events";
import TournamentDetails from "@/components/home-layout/tournament-details";
import PhotoGallery from "@/components/home-layout/photo-gallery";

// Define section data structure
interface SectionData {
  type: string;
  rank: number;
  data: any;
}

export default function Component() {
  // State management
  const [sections, setSections] = useState<SectionData[]>([]);
  const [isLoadingLayout, setIsLoadingLayout] = useState(true);

  // Individual section states (for backward compatibility and easier access)
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [aboutSectionData, setAboutSectionData] = useState<aboutSection | null>(null);
  const [featuredVideos, setFeaturedVideos] = useState<FeaturedVideoItem[]>([]);
  const [joinRucData, setJoinRucData] = useState<any>(null);
  const [posterCards, setPosterCards] = useState<PosterCard[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [eventItems, setEventItems] = useState<any[]>([]);
  const [newsItems, setNewsItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchLayoutData = async () => {
      try {
        setIsLoadingLayout(true);
        const response = await getHomeLayout();

        console.log("=== MAIN PAGE DEBUG ===");
        console.log("Full API Response:", response);

        if (response.status && response.data) {
          const sectionList = response.data.sectionList;
          const processedSections: SectionData[] = [];

          // Process each section
          for (const section of sectionList) {
            // Only process active sections
            if (!section.isActive) continue;

            switch (section.type) {
              case "hero":
                if (section.heroImages && Array.isArray(section.heroImages) && section.heroImages.length > 0) {
                  const sortedHeroImages = [...section.heroImages].sort((a: any, b: any) => a.rank - b.rank);
                  setHeroSlides(sortedHeroImages);
                  processedSections.push({
                    type: "hero",
                    rank: section.rank,
                    data: sortedHeroImages
                  });
                }
                break;

              case "about":
                if (section.aboutDetails) {
                  setAboutSectionData(section.aboutDetails);
                  processedSections.push({
                    type: "about",
                    rank: section.rank,
                    data: section.aboutDetails
                  });
                }
                break;

              case "video_gallery":
                if (section.videos && section.videos.length > 0) {
                  setFeaturedVideos(section.videos);
                  processedSections.push({
                    type: "video_gallery",
                    rank: section.rank,
                    data: section.videos
                  });
                }
                break;

              case "cta":
                if (section.ctaDetails) {
                  const ctaData = {
                    heading: section.heading,
                    subheading: section.subheading,
                    backgroundImage: section.ctaDetails.backgroundImage 
                      ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/${section.ctaDetails.backgroundImage}`
                      : "",
                    mainButtonLabel: section.ctaDetails.mainButton?.label,
                    mainButtonLink: section.ctaDetails.mainButton?.link,
                    cards: section.ctaDetails.cards || []
                  };
                  setJoinRucData(ctaData);
                  processedSections.push({
                    type: "cta",
                    rank: section.rank,
                    data: ctaData
                  });
                }
                break;

              case "news_events":
                processedSections.push({
                  type: "news_events",
                  rank: section.rank,
                  data: null
                });
                break;

              case "photo_gallery":
                if (section.photos && section.photos.length > 0) {
                  // Sort photos by rank
                  const sortedPhotos = [...section.photos].sort((a: any, b: any) => (a.rank || 0) - (b.rank || 0));
                  setPhotos(sortedPhotos);
                  processedSections.push({
                    type: "photo_gallery",
                    rank: section.rank,
                    data: sortedPhotos
                  });
                }
                break;

              case "poster_cards":
                if (section.posterCards && section.posterCards.length > 0) {
                  // Sort poster cards by rank
                  const sortedPosterCards = [...section.posterCards].sort((a: any, b: any) => a.rank - b.rank);
                  setPosterCards(sortedPosterCards);
                  processedSections.push({
                    type: "poster_cards",
                    rank: section.rank,
                    data: sortedPosterCards
                  });
                }
                break;
            }
          }

          // Sort sections by rank
          const sortedSections = processedSections.sort((a, b) => a.rank - b.rank);
          setSections(sortedSections);

          console.log("Processed Sections:", processedSections);
          console.log("Sorted Sections by Rank:", sortedSections);

          // Fetch Events and News
          const events = await getHomeEvents();
          if (events && events.length > 0) {
            const formatted = events.map((ev: any) => ({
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
            const formatted = news.map((ev: any) => ({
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
      } finally {
        setIsLoadingLayout(false);
        console.log("=== LOADING COMPLETE ===");
      }
    };

    fetchLayoutData();
  }, []);

  const formatDate = (date: string) => {
    const d = new Date(date);
    return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
  };

  // Render component based on section type
  const renderSection = (section: SectionData, index: number) => {
    switch (section.type) {
      case "hero":
        return <HeroBanner key={`hero-${index}`} heroSlides={section.data} isLoading={false} />;

      case "about":
        return <AboutSection key={`about-${index}`} aboutSectionData={section.data} />;

      case "video_gallery":
        return <FeaturedVideos key={`videos-${index}`} featuredVideos={section.data} />;

      case "cta":
        return <JoinRucMovement key={`cta-${index}`} joinRucData={section.data} />;

      case "news_events":
        return <EventsAndNews key={`events-${index}`} eventItems={eventItems} newsItems={newsItems} />;

      case "photo_gallery":
        return <PhotoGallery key={`gallery-${index}`} photos={section.data} sectionTitle="Photo Gallery" />;

      case "poster_cards":
        return <TournamentDetails key={`tournament-${index}`} posterCards={section.data} />;

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <MegaMenuHeader />
      <main className="flex-1">
        {isLoadingLayout ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="text-xl">Loading...</div>
          </div>
        ) : (
          <>
            {/* Render sections dynamically based on rank order */}
            {sections.map((section, index) => renderSection(section, index))}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}