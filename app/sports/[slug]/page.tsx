"use client";

  import { use, useEffect, useState } from "react";
  import Header from "@/app/header/page";
  import Footer from "@/app/footer/page";
  import SportHero from "@/components/sport-layout/sport-banner";
  import SportCounter from "@/components/sport-layout/sport-counter";
  import SportTournamentInfo from "@/components/sport-layout/sport-tournament-info";
  import SportAthletes from "@/components/sport-layout/sport-player";
  import SportVideos from "@/components/sport-layout/sport-videos";
  import SportPhotos from "@/components/sport-layout/sport-gallery";
  import SportVisitorInfo from "@/components/sport-layout/sport-visitor-info";
  import SportSponsors from "@/components/sport-layout/sport-sponsors";
  import SportCTABand from "@/components/sport-layout/sport-cta";
  import {
    getSportLayout,
    getAllHeroImages,
    getCounterSection,
    getTournamentDetailsSection,
    getPlayerListSection,
    getVideoGallerySection,
    getPhotoGallerySection,
    getVisitorInfoSection,
    getSponsorsSection,
    getCTABandSection,
    getTournamentPlayers,
    type HeroImage,
    type CounterDetails,
    type TournamentDetailsSection,
    type TournamentInfoData,
    type PlayerListSection,
    type VideoItem,
    type PhotoItem,
    type HandbookDetail,
    type SponsorItem,
    type CTABandData,
    type FormatWithPlayers,
  } from "@/utils/sport-api";

  interface PageProps {
    params: Promise<{ slug: string }>; // params is now a Promise
  }

  export default function SportPage({ params }: PageProps) {
    // Unwrap the params Promise
    const { slug } = use(params);
    
    const [heroSlides, setHeroSlides] = useState<HeroImage[]>([]);
    const [counterData, setCounterData] = useState<CounterDetails | null>(null);
    const [tournamentSection, setTournamentSection] = useState<TournamentDetailsSection | null>(null);
    const [tournamentInfo, setTournamentInfo] = useState<TournamentInfoData | null>(null);
    const [playerSection, setPlayerSection] = useState<PlayerListSection | null>(null);
    const [tournamentPlayers, setTournamentPlayers] = useState<FormatWithPlayers[] | null>(null);
    const [videos, setVideos] = useState<VideoItem[]>([]);
    const [photos, setPhotos] = useState<PhotoItem[]>([]);
    const [handbooks, setHandbooks] = useState<HandbookDetail[]>([]);
    const [handbookHeading, setHandbookHeading] = useState<string>("Visitor Information");
    const [sponsors, setSponsors] = useState<SponsorItem[]>([]);
    const [sponsorsHeading, setSponsorsHeading] = useState<string>("Our Sponsors");
    const [ctaBand, setCTABand] = useState<CTABandData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchSportData = async () => {
        try {
          setIsLoading(true);
          setError(null);

          console.log("=== FETCHING SPORT LAYOUT ===");
          console.log("Sport ID:", slug);

          // Fetch sport layout from API
          const layout = await getSportLayout(slug);

          if (!layout) {
            throw new Error("Failed to load sport layout");
          }

          console.log("Sport Layout Response:", layout);

          // 1. Get ALL hero images (for slider)
          const heroImages = getAllHeroImages(layout);
          if (heroImages.length > 0) {
            setHeroSlides(heroImages);
            console.log(`✓ Found ${heroImages.length} hero image(s)`);
          }

          // 2. Get counter section data
          const counter = getCounterSection(layout);
          if (counter) {
            setCounterData(counter);
            console.log("✓ Counter section data:", counter);
          } else {
            console.log("⚠ No counter section or tournament details");
          }

          // 3. Get tournament details section
          const { section, info } = getTournamentDetailsSection(layout);
          if (section && info) {
            setTournamentSection(section);
            setTournamentInfo(info);
            console.log("✓ Tournament details section");
          }

          // 4. Get player list section and fetch players
          const { section: playerSec, tournamentId } = getPlayerListSection(layout);
          if (playerSec && tournamentId) {
            setPlayerSection(playerSec);
            console.log("✓ Player list section");
            
            // Fetch tournament players
            const players = await getTournamentPlayers(tournamentId);
            if (players) {
              setTournamentPlayers(players);
              console.log("✓ Tournament players loaded");
            }
          }

          // 5. Get video gallery
          const videoList = getVideoGallerySection(layout);
          if (videoList.length > 0) {
            setVideos(videoList);
            console.log(`✓ Found ${videoList.length} video(s)`);
          }

          // 6. Get photo gallery
          const photoList = getPhotoGallerySection(layout);
          if (photoList.length > 0) {
            setPhotos(photoList);
            console.log(`✓ Found ${photoList.length} photo(s)`);
          }

          // 7. Get visitor information / handbook
          const { handbooks: handbookList, heading: handbookTitle } = getVisitorInfoSection(layout);
          if (handbookList.length > 0) {
            setHandbooks(handbookList);
            setHandbookHeading(handbookTitle);
            console.log(`✓ Found ${handbookList.length} handbook(s)`);
          }

          // 8. Get sponsors
          const { sponsors: sponsorList, heading: sponsorTitle } = getSponsorsSection(layout);
          if (sponsorList.length > 0) {
            setSponsors(sponsorList);
            setSponsorsHeading(sponsorTitle);
            console.log(`✓ Found ${sponsorList.length} sponsor(s)`);
          }

          // 9. Get CTA band
          const ctaBandData = getCTABandSection(layout);
          if (ctaBandData) {
            setCTABand(ctaBandData);
            console.log("✓ CTA band loaded");
          }

          console.log("=== DATA FETCH COMPLETE ===");
        } catch (error) {
          console.error("Error fetching sport data:", error);
          setError("Failed to load sport data. Please try again later.");
        } finally {
          setIsLoading(false);
        }
      };

      fetchSportData();
    }, [slug]); // Now using the unwrapped slug

    // Loading state
    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-white">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-xl font-montserrat text-black">Loading sport...</p>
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
      <div className="flex flex-col min-h-[100dvh] theme-pickleball">
        <Header />
        <main className="flex-1">
          {/* 1. Hero Section - Slider or Static */}
          {heroSlides.length > 0 && (
            <SportHero slides={heroSlides} autoPlayInterval={5000} />
          )}

          {/* 2. Counter Section - Countdown Timer */}
          {counterData && (
            <SportCounter
              eventName={counterData.eventName}
              eventSubtitle={counterData.eventSubtitle}
              targetDate={counterData.targetDate}
              logoImage={counterData.logoImage}
              registerLink={counterData.registerLink}
              registerButtonText={counterData.registerButtonText}
            />
          )}

          {/* 3. Tournament Details Section */}
          {tournamentSection && tournamentInfo && (
            <SportTournamentInfo section={tournamentSection} info={tournamentInfo} />
          )}

          {/* 4. Players Section - Show even if no players */}
          {playerSection && (
            <SportAthletes
              tournamentPlayers={tournamentPlayers}
              isLoading={false}
              viewAllLink={tournamentInfo ? `/sports/${slug}/players` : undefined}
              sectionTitle={playerSection.heading || "Meet the Contenders"}
            />
          )}

          {/* 5. Videos Section */}
          {videos.length > 0 && (
            <SportVideos videos={videos} sectionTitle="Latest Videos" />
          )}

          {/* 6. Photos Section */}
          {photos.length > 0 && (
            <SportPhotos photos={photos} sectionTitle="Photo Gallery" />
          )}

          {/* 7. Visitor Information Section */}
          {handbooks.length > 0 && (
            <SportVisitorInfo handbooks={handbooks} sectionTitle={handbookHeading} />
          )}

          {/* 8. Sponsors Section */}
          {sponsors.length > 0 && (
            <SportSponsors sponsors={sponsors} sectionTitle={sponsorsHeading} />
          )}

          {/* 9. CTA Band Section */}
          {ctaBand && <SportCTABand ctaData={ctaBand} />}

          {/* No data fallback */}
          {heroSlides.length === 0 &&
            !counterData &&
            !tournamentSection &&
            videos.length === 0 &&
            photos.length === 0 &&
            handbooks.length === 0 &&
            sponsors.length === 0 && (
              <div className="flex items-center justify-center min-h-[50vh]">
                <p className="text-xl font-montserrat text-gray-600">
                  No content available for this sport.
                </p>
              </div>
            )}
        </main>
        <Footer />
      </div>
    );
  }