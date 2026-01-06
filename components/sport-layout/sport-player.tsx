  "use client";

  import React, { useState, useMemo, useEffect } from "react";
  import Link from "next/link";
  import Image from "next/image";
  import { Button } from "@/components/ui/button";
  import { Card } from "@/components/ui/card";
  import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
  import { Tabs, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
  import { ArrowLeft, ArrowRight } from "lucide-react";
  import { type FormatWithPlayers } from "@/utils/sport-api";

  interface Athlete {
    id: string;
    name: string;
    image: string;
    bgColor: string;
    country: string;
    flag: string;
    format: string;
    gender: string;
  }

  interface SportAthletesProps {
    tournamentPlayers: FormatWithPlayers[] | null;
    isLoading: boolean;
    viewAllLink?: string;
    sectionTitle?: string;
  }

  export default function SportAthletes({
    tournamentPlayers,
    isLoading,
    viewAllLink,
    sectionTitle = "Meet the Contenders",
  }: SportAthletesProps) {
    const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
    const [activeTab, setActiveTab] = useState("");
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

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

    // Generate athlete categories from tournament players
    const athleteCategories = useMemo(() => {
      if (!tournamentPlayers || tournamentPlayers.length === 0) {
        return [];
      }

      return tournamentPlayers.map((format) => ({
        value: format.formatName.toLowerCase(),
        label: format.formatName,
      }));
    }, [tournamentPlayers]);

    // Set initial active tab
    useEffect(() => {
      if (athleteCategories.length > 0 && !activeTab) {
        setActiveTab(athleteCategories[0].value);
      }
    }, [athleteCategories, activeTab]);

    // Generate athletes list from tournament players
    const athletes = useMemo(() => {
      if (!tournamentPlayers || tournamentPlayers.length === 0) {
        return [];
      }

      const bgColors = [
        "bg-blue-600",
        "bg-orange-600",
        "bg-red-600",
        "bg-teal-600",
        "bg-indigo-600",
        "bg-purple-600",
        "bg-pink-600",
        "bg-green-600",
      ];

      const allPlayers: Athlete[] = [];

      tournamentPlayers.forEach((format) => {
        format.participant.forEach((participant) => {
          participant.details.forEach((player) => {
            const fullName = `${player.firstName} ${player.middleName || ""} ${player.lastName}`.trim().slice(0, 10);

            allPlayers.push({
              id: player._id,
              name: fullName,
              image: player.passportPhoto || "",
              bgColor: bgColors[allPlayers.length % bgColors.length],
              country: "International",
              flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
              format: format.formatName,
              gender: player.gender,
            });
          });
        });
      });

      return allPlayers;
    }, [tournamentPlayers]);

    // Filter athletes by active tab
    const filteredAthletes = useMemo(() => {
      if (!athletes || athletes.length === 0) return [];

      const filtered = activeTab
        ? athletes.filter((athlete) => athlete.format.toLowerCase() === activeTab)
        : athletes;

      return filtered;
    }, [athletes, activeTab]);

    return (
      <section
        id="athletes"
        className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-primary-foreground">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              {sectionTitle}
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              {viewAllLink && (
                <Link href={viewAllLink}>
                  <Button
                    variant="link"
                    className="flex items-center gap-1 text-primary hover:text-primary/90 font-montserrat text-sm md:text-base">
                    View All
                  </Button>
                </Link>
              )}
              <div className="hidden md:flex items-center gap-4">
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

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
              <p className="text-gray-500">Loading players...</p>
            </div>
          ) : !athletes || athletes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <p className="text-lg font-montserrat text-gray-500">No players found</p>
            </div>
          ) : (
            <Tabs className="w-full" value={activeTab} onValueChange={setActiveTab}>
              <div className="mb-6 md:mb-8">
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="inline-block min-w-full px-4 md:px-0">
                    <TabsList
                      className="flex md:grid w-full h-auto
                      bg-primary/10 border border-primary/30 rounded-xl md:rounded-2xl p-1 md:p-2 gap-1"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(athleteCategories.length, 5)}, minmax(0, 1fr))`,
                      }}>
                      {athleteCategories.map((category) => (
                        <TabsTrigger
                          key={category.value}
                          value={category.value}
                          className="font-montserrat font-medium whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm flex-shrink-0">
                          {category.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>
                </div>
              </div>

              <Carousel
                opts={{
                  align: "start",
                }}
                setApi={setCarouselApi}
                className="w-full">
                <CarouselContent className="-ml-2 md:-ml-4">
                  {filteredAthletes.map((athlete, index) => (
                    <CarouselItem
                      key={index}
                      className={`${
                        index === filteredAthletes.length - 1
                          ? "px-2 md:px-4"
                          : "pl-2 md:pl-4"
                      } basis-[59.4117%] sm:basis-1/3 md:basis-1/4 lg:basis-1/5`}>
                      <Card
                        className={`relative h-[280px] sm:h-[300px] md:h-50 w-full overflow-hidden rounded-xl md:rounded-2xl shadow-lg 
                        transition-all duration-300 hover:scale-[1.02] bg-white`}>
                        <Image
                          src={`https://ruc-api.pripod.com/${athlete.image}`}
                          alt={athlete.name}
                          fill
                          className="object-fit z-0 p-4"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                        <div className="absolute bottom-3 md:bottom-4 text-center w-full px-2 z-20">
                          <h3 className="text-xl lg:text-xl font-montserrat font-medium text-white leading-tight">
                            {athlete.name}
                          </h3>
                        </div>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </Tabs>
          )}
        </div>
        <style jsx global>{`
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </section>
    );
  }