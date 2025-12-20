"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Footer from "./footer/page";
import Header from "./header/page";
import React, { useEffect, useState } from "react"
import type { CarouselApi } from "@/components/ui/carousel"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { color } from "framer-motion"

export default function Component() {
  const [athletesCarouselApi, setAthletesCarouselApi] = React.useState<CarouselApi | null>(null)
  
  const partnerLogos = [
    { name: "ArcelorMittal", logo: "/placeholder.svg?height=80&width=150&text=ArcelorMittal" },
    { name: "Safeway", logo: "/placeholder.svg?height=80&width=150&text=Safeway" },
    { name: "Alberta Municipalities", logo: "/placeholder.svg?height=80&width=150&text=Alberta+Municipalities" },
    { name: "Albertsons", logo: "/placeholder.svg?height=80&width=150&text=Albertsons" },
    { name: "Aequitas", logo: "/placeholder.svg?height=80&width=150&text=Aequitas" },
    { name: "Cloud Pharmacy", logo: "/placeholder.svg?height=80&width=150&text=Cloud+Pharmacy" },
  ]

  const sponsorLogos = [
    { name: "Company3", logo: "/placeholder.svg?height=80&width=150&text=Company3" },
    {
      name: "Toronto District School Board",
      logo: "/placeholder.svg?height=80&width=150&text=Toronto+District+School+Board",
    },
    { name: "Flipp", logo: "/placeholder.svg?height=80&width=150&text=Flipp" },
    { name: "Dress For Success Toronto", logo: "/placeholder.svg?height=80&width=150&text=Dress+For+Success+Toronto" },
    { name: "ArcelorMittal", logo: "/placeholder.svg?height=80&width=150&text=ArcelorMittal" },
    { name: "Safeway", logo: "/placeholder.svg?height=80&width=150&text=Safeway" },
    { name: "Alberta Municipalities", logo: "/placeholder.svg?height=80&width=150&text=Alberta+Municipalities" },
    { name: "Albertsons", logo: "/placeholder.svg?height=80&width=150&text=Albertsons" },
  ]


    const [timeLeft, setTimeLeft] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  useEffect(() => {
    const targetDate = new Date("2026-01-04T00:00:00");

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header/>
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center text-center overflow-hidden"
        >
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/jon-matthews-FVhXFRkLcpA-unsplash.jpg"
              alt="Pickleball player in action on a court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          <div className="relative z-10 space-y-6 md:space-y-8 px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
            <h1 className="flex justify-center gap-4 flex-wrap text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
                  <span className="text-white">Where</span>
  <span className="outline-text">Competition</span>
  <span className="text-white">Meets</span>
    <span className="text-white">Culture</span>
            </h1>


            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4">
              Experience the ultimate fusion of sport, entertainment, and lifestyle at the Rise Up Championship.
            </p>
              <Button
                className="bg-primary hover:bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base shadow-lg transition-all duration-200"
              >
                Register Now
              </Button>
          </div>
        </section>

        {/* Countdown Timer Strip */}
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20"
        >
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
              <div className="flex items-center gap-3 md:gap-4">

                <div className="text-center lg:text-left">
                  <h3 className="text-base md:text-lg lg:text-3xl xl:text-4xl font-anton text-white">
                    THE GRAND SLAM 2025
                  </h3>
                  <p className="font-montserrat opacity-90 text-sm md:text-base lg:text-lg text-white">
                    Upcoming Tournament
                  </p>
                </div>
              </div>
                            <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
                {["days", "hours", "minutes", "seconds"].map((unit, index) => (
                  <div
                    key={index}
                    className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                      {timeLeft[unit as keyof typeof timeLeft]}
                    </div>
                    <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                      {unit}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center">
                <Button
                  variant="white"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base tracking-normal shadow-lg transition-all duration-200"
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Tournaments Section */}
        <section
          id="tournaments"
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-white"
        >
            <div className="space-y-4 md:space-y-6">
            <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                    HOW RUC WORKS
                  </h2>

                  <div className="max-w-4xl mx-auto ">
                    <p className="text-center text-base font-montserrat text-black mb-16">
                      Rise Up Championship (RUC) is a high-stakes pro pickleball league where top-ranked players and elite team owners compete across a thrilling season for the sport’s most coveted trophy, redefining how the game is played, watched, and experienced
                    </p>
 
                  </div>
</div>

          <div className="container px-4 md:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-stretch">
              <div
                className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                style={{ backgroundImage: "url('/images/padel-player-action.jpeg')" }}
              >
                <div className="absolute inset-0 bg-black/50 z-0"></div>

                <div className="relative z-10">
                  <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                    SEPT 26–28, 2025
                  </p>
                  <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white uppercase mt-2">
                    THE GRAND
                    <br />
                    SLAM
                  </h2>
                </div>

                <div className="relative z-10">
                  <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg leading-relaxed">
                    Join us for the most anticipated event of the year! The Grand Slam tournament promises intense
                    competition, unforgettable moments, and a celebration of sportsmanship.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                      <Button
                      
                      className="bg-primary hover:bg-primary  text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200"
                    >
                      Register Now
                    </Button>
                    <div className="flex gap-5">
                    <Button
                    variant="white"
                      className=" w-full font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base shadow-lg transition-all duration-200"
                    >
                      Details
                    </Button>
                  
                    <Button
                      variant="light-grey-outline"
                      className="w-full font-montserrat font-medium px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200"
                    >
                      Tickets
                    </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3 bg-black rounded-2xl p-4 md:p-6 flex flex-col relative text-white border border-gray-800">
                <div className="absolute top-3 md:top-4 right-3 md:right-4 bg-white text-black text-xs font-bold uppercase px-2 md:px-3 py-1 md:py-1.5 rounded-full">
                  Upcoming
                </div>

                <div className="flex-grow ">
                  <h3 className="w-[70%] mb-3 font-anton text-xl md:text-l uppercase">Men's R32 | Center Court | Followed by</h3>
                  {/* <p className="text-xs text-gray-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                    Men's R32 | Center Court | Followed by
                  </p> */}

                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-4 md:w-5 h-2 md:h-3 bg-[#009639]"></div>
                          <span className="font-semibold text-sm md:text-base">NOGUEIRA</span>
                        </div>
                        <div className="flex gap-1 md:gap-2 text-gray-500 font-mono text-xs md:text-sm">
                          <span>5</span>
                          <span>6</span>
                          <span>4</span>
                          <span>6</span>
                          <span>7</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-1 md:mt-2">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-4 md:w-5 h-2 md:h-3 bg-[#6cacef]"></div>
                          <span className="font-semibold text-sm md:text-base">FASSIO GOYENCHE</span>
                        </div>
                        <div className="flex gap-1 md:gap-2 text-gray-500 font-mono text-xs md:text-sm">
                          <span>6</span>
                          <span>8</span>
                          <span>9</span>
                          <span>4</span>
                          <span>4</span>
                        </div>
                      </div>
                    </div>

                    <hr className="border-gray-800" />

                    <div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-4 md:w-5 h-2 md:h-3 bg-[#ffc400]"></div>
                          <span className="font-semibold text-sm md:text-base">VIRSEDA</span>
                        </div>
                        <div className="flex gap-1 md:gap-2 text-gray-500 font-mono text-xs md:text-sm">
                          <span>2</span>
                          <span>8</span>
                          <span>2</span>
                          <span>5</span>
                          <span>-</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-1 md:mt-2">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-4 md:w-5 h-2 md:h-3 bg-[#6cacef]"></div>
                          <span className="font-semibold text-sm md:text-base">OSORO</span>
                        </div>
                        <div className="flex gap-1 md:gap-2 text-gray-500 font-mono text-xs md:text-sm">
                          <span>7</span>
                          <span>4</span>
                          <span>3</span>
                          <span>-</span>
                          <span>-</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 md:mt-8 flex flex-col items-center gap-3 md:gap-4">
                  <Button
                    variant="light-grey-outline"
                    className="w-full font-bold transition-all duration-200 text-xs md:text-sm"
                  > Where to watch
                  </Button>
                  <div className="hidden md:flex items-center gap-4 text-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => athletesCarouselApi?.scrollPrev()}
                      disabled={!athletesCarouselApi?.canScrollPrev()}
                      className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span className="sr-only">Previous slide</span>
                    </Button>
                    <span className="font-mono">1 / 16</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => athletesCarouselApi?.scrollNext()}
                      disabled={!athletesCarouselApi?.canScrollNext()}
                      className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      <ArrowRight className="h-4 w-4" />
                      <span className="sr-only">Next slide</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        {/* <section id="about-us" className="relative w-full py-6 md:py-48 lg:py-48 xl:py-8 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2149434129.jpg-Pl5IGdae4lH1gbGuql6IiT1Fk3J2CG.jpeg"
              alt="Aerial view of pickleball court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-primary/70"></div>
          </div>

          <div className="relative z-10 container px-4 md:px-6 lg:px-8 max-w-5xl mx-auto">
            <Card className="bg-[#1d1c0f] backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
              <CardContent className="p-3 md:p-8 lg:p-12 text-center">
                <div className="space-y-6 md:space-y-8">
                  <h2 className="font-anton tracking-tight text-white text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase leading-tight">
                    HOW RUC WORKS
                  </h2>

                  <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
                    <p className="text-base font-montserrat text-white leading-relaxed">
                      Rise Up Championship (RUC) is a high-stakes pro pickleball league where top-ranked players and elite team owners compete across a thrilling season for the sport’s most coveted trophy, redefining how the game is played, watched, and experienced
                    </p>

                    
                  </div>

                  <div className="pt-2 md:pt-3 m-0">
                    <Button
                      variant="default"
                      className="font-montserrat font-medium px-8 md:px-12 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200 shadow-lg"
                    >
                      Get to know us
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section> */}

        {/* Schedule Section */}
        {/* <section id="schedule" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
          <div className="">
            <div className="container px-4 md:px-6 lg:px-8 flex  lg:flex-row items-center lg:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Upcoming Schedule
              </h2>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4 lg:w-auto">
                <div className="flex  sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
                  <Button variant="light-grey-outline"
                    className="md:hidden flex items-center gap-2 font-montserrat font-medium px-4 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200 justify-center sm:justify-start" >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="light-grey-outline"
                    className=" md:hidden flex items-center gap-2 font-montserrat font-medium px-4 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200 justify-center sm:justify-start">
                    <Clock className="w-4 h-4" />
                  </Button>

                  <Button
                    variant="light-grey-outline"
                    className="hidden md:flex items-center gap-2 font-montserrat font-medium px-4 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200 justify-center sm:justify-start"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </Button>
                  <Button
                    variant="light-grey-outline"
                    className="hidden md:flex items-center gap-2 font-montserrat font-medium px-4 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200 justify-center sm:justify-start"
                  >
                    <Clock className="w-4 h-4" />
                    Time Zone Toggle
                  </Button>
                </div>
                <div className="hidden md:flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => scheduleCarouselApi?.scrollPrev()}
                    disabled={!scheduleCarouselApi?.canScrollPrev()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => scheduleCarouselApi?.scrollNext()}
                    disabled={!scheduleCarouselApi?.canScrollNext()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                    <span className="sr-only">Next slide</span>
                  </Button>
                </div>
              </div>
            </div>
            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveScheduleTab}>
              <div className="flex justify-center mb-6 md:mb-8 container px-4 md:px-6 lg:px-8">
                <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 h-auto flex-wrap bg-card border border-border/30 rounded-xl md:rounded-2xl p-1 md:p-2 gap-1">
                  <TabsTrigger
                    value="all"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    All Matches
                  </TabsTrigger>
                  <TabsTrigger
                    value="men-singles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Men's Singles
                  </TabsTrigger>
                  <TabsTrigger
                    value="women-singles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Women's Singles
                  </TabsTrigger>
                  <TabsTrigger
                    value="men-doubles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Men's Doubles
                  </TabsTrigger>
                  <TabsTrigger
                    value="women-doubles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Women's Doubles
                  </TabsTrigger>
                  <TabsTrigger
                    value="mixed-doubles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Mixed Doubles
                  </TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value={activeScheduleTab}>
                <div className="pl-4 md:pl-6 lg:pl-8">
                <Carousel
                  opts={{
                    align: "start",
                  }}
                  setApi={setScheduleCarouselApi}
                  className="w-full"
                >
                  <CarouselContent className="-ml-2 md:-ml-4">
                    {filteredScheduleMatches.map((match, index) => (
                      <CarouselItem key={index} className="basis-[66.6666%] sm:basis-[50%] lg:basis-[29.4117%] pl-2 md:pl-4">
                        <Card className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden hover:bg-white/15">
                          <div className="relative aspect-video overflow-hidden">
                            <Image
                              src={match.image || "/placeholder.svg?height=150&width=250&text=Match+Image"}
                              alt={match.type}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader className="pb-2 md:pb-3 px-4 md:px-6 pt-4 md:pt-6">
                            <CardTitle className="text-lg md:text-xl font-montserrat flex items-center gap-2">
                              <CalendarDays className="w-4 md:w-5 h-4 md:h-5 text-primary" /> {match.type}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="flex-1 flex flex-col justify-between font-montserrat px-4 md:px-6 pb-4 md:pb-6 pt-0">
                            <p className="text-muted-foreground text-sm md:text-base">{match.players}</p>
                            <p className="text-xs md:text-sm text-gray-500 mt-2 flex items-center gap-1">
                              <Clock className="w-3 md:w-4 h-3 md:h-4" /> {match.time}
                            </p>
                            <Button
                              variant="light-grey-outline"
                              className="mt-3 md:mt-4 w-full font-montserrat font-medium text-xs md:text-sm"
                            >
                              View Details
                            </Button>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section> */}

        {/* Athletes Section */}
        {/* <section id="athletes" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
          <div className="">
            <div className="container px-4 md:px-6 lg:px-8 flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Meet the Contenders
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <Button
                  variant="link"
                  className="flex items-center gap-1 text-primary hover:text-primary/90 font-montserrat text-sm md:text-base"
                >
                  View All
                </Button>
                <div className="hidden md:flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => athletesCarouselApi?.scrollPrev()}
                    disabled={!athletesCarouselApi?.canScrollPrev()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => athletesCarouselApi?.scrollNext()}
                    disabled={!athletesCarouselApi?.canScrollNext()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                    <span className="sr-only">Next slide</span>
                  </Button>
                </div>
              </div>
            </div>
            <Tabs defaultValue="all" className="w-full" onValueChange={setActiveAthleteTab}>
              <div className="container px-4 md:px-6 lg:px-8 flex justify-center mb-6 md:mb-8">
                <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto flex-wrap bg-card border border-border/30 rounded-xl md:rounded-2xl p-1 md:p-2 gap-1">
                  <TabsTrigger
                    value="all"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    All
                  </TabsTrigger>
                  <TabsTrigger
                    value="singles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Singles
                  </TabsTrigger>
                  <TabsTrigger
                    value="doubles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Doubles
                  </TabsTrigger>
                  <TabsTrigger
                    value="mixed doubles"
                    className="font-montserrat font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg md:rounded-xl px-3 md:px-6 py-2 md:py-3 transition-all duration-200 text-xs md:text-sm"
                  >
                    Mixed Doubles
                  </TabsTrigger>
                </TabsList>
              </div>
              <Carousel
                opts={{
                  align: "start",
                }}
                setApi={setAthletesCarouselApi}
                className="w-full pl-4 md:pl-6 lg:pl-8"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {filteredAthletes.map((athlete, index) => (
                    <CarouselItem
                      key={index} 
                      className={`${
    index === athletes.length - 1
      ? "px-2 md:px-4"
      : "pl-2 md:pl-4"
  } basis-[59.4117%] sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6`}
                    >
                      <Card
                        className={`relative h-[280px] sm:h-[320px] md:h-[350px] w-full overflow-hidden rounded-xl md:rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] ${athlete.bgColor}`}
                      >
                        <Image
                          src={athlete.image || "/placeholder.svg"}
                          alt={athlete.name}
                          fill
                          className="object-cover z-0"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                        {athlete.flag && (
                          <Image
                            src={athlete.flag || "/placeholder.svg"}
                            alt={`${athlete.country} flag`}
                            width={32}
                            height={24}
                            className="absolute top-3 md:top-4 right-3 md:right-4 z-30 rounded-sm shadow-md w-6 md:w-8 h-4 md:h-6"
                          />
                        )}
                        <div className="absolute bottom-3 md:bottom-4 text-center w-full px-2 z-20">
                          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-anton text-white leading-tight">
                            {athlete.name.split(" ")[0]}
                          </h3>
                          <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-anton text-white leading-tight">
                            {athlete.name.split(" ").slice(1).join(" ")}
                          </p>
                          <p className="text-xs md:text-sm font-montserrat text-white/80 mt-1">
                            {athlete.country} - {athlete.format}
                          </p>
                        </div>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </Tabs>
          </div>
        </section> */}

        {/* Visitors Section */}
        {/* <section
          id="visitors"
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
        >
          <div className="container px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-anton tracking-tight text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                Plan Your Visit
              </h2>
              <p className="text-base sm:text-lg md:text-xl font-montserrat text-white/80 max-w-3xl mx-auto leading-relaxed px-4">
                Everything you need for an unforgettable tournament experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-16">
              <Card className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden hover:bg-white/15">
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-[url('/images/plan2.jpg')] bg-cover bg-center"></div>
                  <div  className="absolute inset-0 bg-black/20 z-10">
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                    <h3 className="text-2xl md:text-3xl font-anton tracking-tight mb-1 md:mb-2">Visitor Handbook</h3>
                    <p className="text-white/90 font-montserrat text-base md:text-lg">Complete tournament guide</p>
                  </div>
                  </div>
                </div>
                <CardContent className="p-6 md:p-8">
                  <p className="font-montserrat text-white/80 text-sm md:text-base lg:text-lg mb-4 md:mb-6 leading-relaxed">
                    Your comprehensive guide covering schedules, venue maps, parking, dining options, and insider tips
                    for the perfect tournament experience.
                  </p>
                  <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-blue-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Tournament schedules & venue maps</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-blue-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Parking & transportation info</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-blue-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Dining & entertainment options</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden hover:bg-white/15">
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-[url('/images/plan1.jpg')] bg-cover bg-center"></div>
                  <div  className="absolute inset-0 bg-black/20 z-10">
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                    <h3 className="text-2xl md:text-3xl font-anton tracking-tight mb-1 md:mb-2">Accommodation</h3>
                    <p className="text-white/90 font-montserrat text-base md:text-lg">Hotels & stays nearby</p>
                  </div>
                  </div>
                </div>
                <CardContent className="p-6 md:p-8">
                  <p className="font-montserrat text-white/80 text-sm md:text-base lg:text-lg mb-4 md:mb-6 leading-relaxed">
                    Discover premium hotels, cozy bed & breakfasts, and budget-friendly options near the venue. Special
                    tournament rates available.
                  </p>
                  <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-emerald-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Luxury hotels & resorts</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-emerald-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Budget-friendly options</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 text-white/70">
                      <div className="w-1.5 md:w-2 h-1.5 md:h-2 bg-emerald-400 rounded-full"></div>
                      <span className="font-montserrat text-sm md:text-base">Special tournament rates</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
              <Button variant="white" className="mx-auto flex font-montserrat font-bold py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-300 group-hover:shadow-lg">
              View More</Button>
            
          </div>
        </section> */}

        {/* Videos Section */}
        {/* <section id="videos" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Latest Videos
              </h2>
              <div className="flex items-center gap-3 md:gap-4">
                <Button
                  variant="link"
                  className="flex items-center gap-1 text-primary hover:text-primary/90 font-montserrat text-sm md:text-base"
                >
                  View All Videos
                </Button>
                <div className="hidden md:flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => videosCarouselApi?.scrollPrev()}
                    disabled={!videosCarouselApi?.canScrollPrev()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Previous slide</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => videosCarouselApi?.scrollNext()}
                    disabled={!videosCarouselApi?.canScrollNext()}
                    className="h-8 w-8 rounded-full border border-border/30 text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ArrowRight className="h-4 w-4" />
                    <span className="sr-only">Next slide</span>
                  </Button>
                </div>
              </div>
            </div>
            <Carousel
              opts={{
                align: "start",
              }}
              setApi={setVideosCarouselApi}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {videos.map((video, index) => (
                  <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3 pl-2 md:pl-4">
                    <Card className="group bg-card text-card-foreground border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                      <Link href={video.link} className="block">
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={video.thumbnail || "/placeholder.svg?height=200&width=350&text=Video+Thumbnail"}
                            alt={video.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/60 transition-all duration-300">
                            <PlayCircle className="w-12 md:w-16 h-12 md:h-16 text-white opacity-80 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-110" />
                          </div>
                        </div>
                      </Link>
                      <CardHeader className="pb-2 md:pb-3 px-4 md:px-6 pt-4 md:pt-6">
                        <CardTitle className="text-lg md:text-xl font-montserrat">{video.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="font-montserrat px-4 md:px-6 pb-4 md:pb-6 pt-0">
                        <p className="text-muted-foreground text-sm md:text-base">{video.description}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section> */}

        {/* Partners & Sponsors Section */}
        {/* 
        <section id="partners-sponsors" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
          <div className="">
            <div className="container px-4 md:px-6 lg:px-8 mb-10 md:mb-12">
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="text-center lg:text-left">
                  <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                    Partners
                  </h2>
                  <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                    Meet the trusted brands and organizations that power our journey
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {partnerLogos.map((partner, index) => (
                    <div
                      key={index}
                      className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <Image
                        src={partner.logo || "/placeholder.svg"}
                        alt={partner.name}
                        width={150}
                        height={80}
                        className="h-12 md:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <hr></hr>
            <div className="container px-4 md:px-6 lg:px-8 mt-10 md:mt-12">
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="mb-8 md:mb-12 text-left">
                <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                  Sponsors
                </h2>
                <p className="text-base md:text-lg font-montserrat text-muted-foreground mt-3 md:mt-4">
                  Powered by the brands that fuel our game
                </p>
              </div>
              <div className="relative w-full overflow-hidden py-3  md:py-4">
                  <div className="pointer-events-none absolute inset-0 z-10 flex justify-between">
    <div className="w-16 md:w-24 bg-gradient-to-r from-#fff to-transparent" />
    <div className="w-16 md:w-24 bg-gradient-to-l from-#fff to-transparent" />
  </div>
                <div className="flex animate-scroll-left">
                  {[...sponsorLogos, ...sponsorLogos].map((sponsor, index) => (
                    <div key={index} className="flex-shrink-0 px-6 md:px-8">
                      <Image
                        src={sponsor.logo || "/placeholder.svg"}
                        alt={sponsor.name}
                        width={150}
                        height={80}
                        className="h-16 md:h-20 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </div>
          </div>
        </section> */}

        
        {/* Live Channels Section */}
        {/* <section
          id="live-channels"
          className="relative w-full py-12 md:py-16 lg:py-28 xl:py-36 flex items-center justify-center text-center overflow-hidden"
        >
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/padel-player-action.jpeg"
              alt="Padel player in action"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 container px-4 md:px-6 lg:px-8">
            <h2 className="mb-5 font-anton tracking-tight text-center md:text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
              Watch Live Tournament Matches
            </h2>
            <Button
              variant="default"
              className="md:m-0 m-auto flex font-montserrat font-medium px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200"
            >
              Subscribe Now
            </Button>
          </div>
        </section> */}
      </main>
      <Footer/>
    </div>
  )
}
