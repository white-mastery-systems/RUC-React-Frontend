"use client";

import { useEffect, useState } from "react";
import Header from "@/app/header/page";
import Footer from "@/app/footer/page";
import EventBanner from "@/components/event-layout/event-banner";
import EventCounter from "@/components/event-layout/event-counter";
import EventAbout from "@/components/event-layout/event-about";
import EventVideos from "@/components/event-layout/event-videos";
import EventGallery from "@/components/event-layout/event-gallery";
import EventSponsors from "@/components/event-layout/event-sponsors";
import EventCTABand from "@/components/event-layout/event-cta";
import EventVenue from "@/components/event-layout/event-venue";
import EventSchedule from "@/components/event-layout/event-schedule";
import {
  getEventLayout,
  getAllActiveSections,
  type Section,
  type HeroImage,
  type CounterDetails,
  type AboutDetails,
  type Video,
  type Photo,
  type SponsorsDetails,
  type CTABandDetails,
} from "@/utils/event-api";

interface PageProps {
  params: { slug: string };
}

// Interface for processed section data
interface ProcessedSection {
  type: string;
  rank: number;
  data: any;
}

export default function EventsPage({ params }: PageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [sections, setSections] = useState<ProcessedSection[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const eventId = params.slug;

        console.log("=== FETCHING EVENT DATA ===");
        console.log("Event ID:", eventId);

        // Fetch event layout
        const layout = await getEventLayout(eventId);
        console.log("Event Layout Response:", layout);

        // Get all active sections sorted by rank
        const activeSections = getAllActiveSections(layout);
        console.log("Active sections:", activeSections);

        // Process sections
        const processedSections: ProcessedSection[] = [];

        activeSections.forEach((section: Section) => {
          console.log(`Processing section: ${section.type} (rank: ${section.rank})`);

          switch (section.type) {
            case "hero":
              if (section.heroImages && section.heroImages.length > 0) {
                const sortedHeroImages = [...section.heroImages].sort(
                  (a, b) => a.rank - b.rank
                );
                processedSections.push({
                  type: "hero",
                  rank: section.rank,
                  data: sortedHeroImages,
                });
                console.log(`✓ Hero section added (rank ${section.rank})`);
              }
              break;

            case "counter":
              if (section.counterDetails) {
                processedSections.push({
                  type: "counter",
                  rank: section.rank,
                  data: section.counterDetails,
                });
                console.log(`✓ Counter section added (rank ${section.rank})`);
              }
              break;

            case "about":
              if (section.aboutDetails) {
                processedSections.push({
                  type: "about",
                  rank: section.rank,
                  data: section.aboutDetails,
                });
                console.log(`✓ About section added (rank ${section.rank})`);
              }
              break;

            case "video_gallery":
              if (section.videos && section.videos.length > 0) {
                const sortedVideos = [...section.videos].sort(
                  (a, b) => a.rank - b.rank
                );
                processedSections.push({
                  type: "video_gallery",
                  rank: section.rank,
                  data: sortedVideos,
                });
                console.log(`✓ Video gallery section added (rank ${section.rank})`);
              }
              break;

            case "photo_gallery":
              if (section.photos && section.photos.length > 0) {
                const sortedPhotos = [...section.photos].sort(
                  (a, b) => a.rank - b.rank
                );
                processedSections.push({
                  type: "photo_gallery",
                  rank: section.rank,
                  data: sortedPhotos,
                });
                console.log(`✓ Photo gallery section added (rank ${section.rank})`);
              }
              break;

            case "sponsors":
              if (section.sponsorsDetails) {
                processedSections.push({
                  type: "sponsors",
                  rank: section.rank,
                  data: section.sponsorsDetails,
                });
                console.log(`✓ Sponsors section added (rank ${section.rank})`);
              }
              break;

            case "cta_band":
              if (section.ctaBand) {
                processedSections.push({
                  type: "cta_band",
                  rank: section.rank,
                  data: section.ctaBand,
                });
                console.log(`✓ CTA band section added (rank ${section.rank})`);
              }
              break;

            case "event_details":
              // TODO: Add EventDetails component when ready
              console.log(`⚠ Event details section skipped (rank ${section.rank}) - component not implemented`);
              break;

            default:
              console.log(`⚠ Unknown section type: ${section.type} (rank ${section.rank})`);
              break;
          }
        });

        // Sort by rank (already sorted by getAllActiveSections, but just to be safe)
        const sortedSections = processedSections.sort((a, b) => a.rank - b.rank);
        setSections(sortedSections);

        console.log("=== PROCESSED SECTIONS (in order) ===");
        sortedSections.forEach((section) => {
          console.log(`Rank ${section.rank}: ${section.type}`);
        });
        console.log("=== DATA FETCH COMPLETE ===");
      } catch (error) {
        console.error("Error fetching event data:", error);
        setError("Failed to load event data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventData();
  }, [params.slug]);

  // Function to render section based on type
  const renderSection = (section: ProcessedSection, index: number) => {
    switch (section.type) {
      case "hero":
        return (
          <EventBanner
            key={`hero-${index}`}
            slides={section.data as HeroImage[]}
            autoPlayInterval={5000}
          />
        );

      case "counter":
        return (
          <EventCounter
            key={`counter-${index}`}
            counterData={section.data as CounterDetails}
          />
        );

      case "about":
        return (
          <EventAbout
            key={`about-${index}`}
            aboutData={section.data as AboutDetails}
          />
        );

      case "video_gallery":
        return (
          <EventVideos
            key={`videos-${index}`}
            videos={section.data as Video[]}
            sectionTitle="Latest Videos"
          />
        );

      case "photo_gallery":
        return (
          <EventGallery
            key={`gallery-${index}`}
            photos={section.data as Photo[]}
            sectionTitle="Photo Gallery"
          />
        );

      case "sponsors":
        return (
          <EventSponsors
            key={`sponsors-${index}`}
            sponsorsData={section.data as SponsorsDetails}
          />
        );

      case "cta_band":
        return (
          <EventCTABand
            key={`cta-${index}`}
            ctaData={section.data as CTABandDetails}
          />
        );

        // case "event_schedule":
        // return (
        //   <EventSchedule
        //     key={`schedule-${index}`}
        //     schedule={section.data}
        //   />
        // );

        // case "event_venue":
        // return (  
        //   <EventVenue
        //     key={`venue-${index}`}
        //     venueName={section.data.venueName}
        //     address={section.data.address}
        //     email={section.data.email}
        //     mapEmbedUrl={section.data.mapEmbedUrl}
        //   />
        // );

      default:
        return null;
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl font-montserrat text-black">Loading event...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <h1 className="text-3xl font-anton text-black mb-4">Error</h1>
          <p className="text-lg font-montserrat text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />

      {/* Dynamically render all sections in rank order */}
      {sections.map((section, index) => renderSection(section, index))}

      {/* Show message if no sections */}
      {sections.length === 0 && (
        <div className="flex items-center justify-center min-h-[50vh]">
          <p className="text-xl font-montserrat text-gray-600">
            No content available for this event.
          </p>
        </div>
      )}

<EventVenue />

<EventSchedule />

      <Footer />
    </>
  );
}