"use client";

import { useEffect, useState } from "react";
import Header from "@/app/header/page";
import Footer from "@/app/footer/page";
import SportHero from "@/components/sport-layout/sport-banner";
import SportCountdown from "@/components/sport-layout/sport-counter";
import SportTournamentInfo from "@/components/sport-layout/sport-tournament-info";
import SportAthletes from "@/components/sport-layout/sport-player";
import SportVideos from "@/components/sport-layout/sport-videos";
import SportGallery from "@/components/sport-layout/sport-gallery";
import SportSponsors from "@/components/sport-layout/sport-sponsors";
import SportVisitorInfo from "@/components/sport-layout/sport-visitor-info";
import SportStreamBanner from "@/components/sport-layout/sport-cta";
import {
  getTournamentDetails,
  getTournamentPlayers,
  type TournamentDetails,
  type FormatWithPlayers,
} from "@/utils/sport-api";

interface PageProps {
  params: { slug: string };
}

export default function SportPage({ params }: PageProps) {
  const [tournamentDetails, setTournamentDetails] = useState<TournamentDetails | null>(null);
  const [tournamentPlayers, setTournamentPlayers] = useState<FormatWithPlayers[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sport-specific ID - this would come from API or config
  const tournamentId = "68d5ab23e0b01103ed054bf0";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const details = await getTournamentDetails(tournamentId);
        const players = await getTournamentPlayers(tournamentId);

        setTournamentDetails(details);
        setTournamentPlayers(players);
        console.log("Tournament Details:", details);
        console.log("Tournament Players:", players);
      } catch (error) {
        console.error("Error setting tournament data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Static data (replace with API calls later)
  const videos = [
    {
      title: "Tournament Highlights: Day 1",
      description: "Catch all the action from the opening day of the championship!",
      videoUrl: "/videos/pickleball/day1-highlight-1.mp4",
      thumbnailUrl: "/videos/pickleball/day1-highlight-1.png",
    },
    {
      title: "Tournament Highlights: Day 2",
      description: "Relive the thrilling moments of the championship final.",
      videoUrl: "/videos/pickleball/day2-highlight-1.mp4",
      thumbnailUrl: "",
    },
  ];

  const galleryImages = [
    {
      title: "Opening Ceremony",
      description: "The grand opening ceremony",
      imageUrl: "/gallery/pickleball/1.jpg",
    },
    {
      title: "Championship Match",
      description: "Intense moments from the championship final",
      imageUrl: "/gallery/pickleball/2.jpg",
    },
  ];

  const titleSponsor = {
    name: "Cheers Music",
    logo: "/images/sponsor/title/cheers_music.png",
  };

  const associateSponsors = [
    { name: "AWIPL", logo: "/images/sponsor/associate/awipl.png" },
    { name: "DRA", logo: "/images/sponsor/associate/dra.png" },
    { name: "Harrier EV", logo: "/images/sponsor/associate/harrier.png" },
  ];

  const partnerCategories = [
    {
      title: "Association Partner",
      partners: [
        { name: "IPA", logo: "/images/partner/association/ipa.png" },
        { name: "PWR", logo: "/images/partner/association/pwr.png" },
      ],
    },
    {
      title: "Equipment Partner",
      partners: [
        { name: "FRANKLIN", logo: "/images/partner/equipment/franklin.png" },
      ],
    },
  ];

  const visitorDownloads = [
    {
      title: "Tournament Handbook",
      subtitle: "Complete tournament guide",
      description: "Download our comprehensive tournament handbook with all the essential information you need for game day.",
      backgroundImage: "/images/handbook.jpg",
      downloadUrl: "/images/RUC-Tournament-Handbook-3.0.pdf",
      downloadText: "Download Handbook",
    },
    {
      title: "Plan Your Visit",
      subtitle: "Essential visitor information",
      description: "Discover everything you need to know about visiting the tournament, including venue maps, parking information, and local amenities.",
      backgroundImage: "/gallery/pickleball/22.jpg",
      downloadUrl: "/images/Visitor-Guide.pdf",
      downloadText: "Download Guide",
    },
  ];

  return (
    <div className="flex flex-col min-h-[100dvh] theme-pickleball">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <SportHero
          title="Where Legends Rise"
          subtitle="Step into the arena of high-stakes battles, electric crowds, and unforgettable moments of the pickleball tournament."
          bannerImage="/images/pb-banner.jpg"
          showScheduleButton={false}
        />

        {/* Countdown Timer */}
        <SportCountdown
          eventName="PICKLEBALL BY THE BAY 2025"
          eventSubtitle="Upcoming Tournament"
          targetDate="2025-09-26T00:00:00"
          logoImage="/images/ruc_pickleball.jpg"
          registerLink="/register"
          registerButtonText="Register Now"
        />

        {/* Tournament Information */}
        <SportTournamentInfo
          title="Pickleball by the bay"
          subtitle="SEPT 26–28, 2025"
          description="Watch the fiercest pickleball battles unfold as champions rise, rivalries ignite, and the crowd fuels the fire."
          dates="September 26th, 27th & 28th – 2025"
          location={{
            venue: "VGP Golden Beach Resort – Beach Lawn",
            address: "No.5/159, East Coast Road, Injambakkam, Chennai – 600 115, Tamil Nadu, India",
          }}
          registrationDeadline="September 10th 2025"
          bannerImage="/images/pb-banner1.jpg"
          drawsLink={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=draws`}
          playersLink={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=player-list`}
        />

        {/* Athletes Section */}
        <SportAthletes
          tournamentPlayers={tournamentPlayers}
          isLoading={isLoading}
          viewAllLink={`/pickleball/pickleball-tournament-details/${tournamentId}?tab=player-list`}
        />

        {/* Videos Section */}
        <SportVideos videos={videos} sectionTitle="Latest Videos" />

        {/* Gallery Section */}
        <SportGallery images={galleryImages} sectionTitle="Photo Gallery" />

        {/* Visitor Information */}
        <SportVisitorInfo
          sectionTitle="Visitor Information"
          sectionDescription="Everything you need for an unforgettable tournament experience"
          downloads={visitorDownloads}
        />

        {/* Sponsors & Partners */}
        <SportSponsors
          titleSponsor={titleSponsor}
          associateSponsors={associateSponsors}
          partnerCategories={partnerCategories}
        />

        {/* Live Streaming Banner */}
        <SportStreamBanner
          title="Stream the excitement live with us"
          backgroundImage="/images/pb-banner2.jpg"
        />
      </main>
      <Footer />
    </div>
  );
}