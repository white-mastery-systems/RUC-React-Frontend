"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, Download, Clock, ArrowLeft, ArrowRight, PlayCircle, View, Facebook, Twitter, Instagram, Youtube } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import React from "react"
import type { CarouselApi } from "@/components/ui/carousel"

export default function Component() {
  const [athletesCarouselApi, setAthletesCarouselApi] = React.useState<CarouselApi | null>(null)
  const [videosCarouselApi, setVideosCarouselApi] = React.useState<CarouselApi | null>(null)
  const [scheduleCarouselApi, setScheduleCarouselApi] = React.useState<CarouselApi | null>(null)
  const [activeAthleteTab, setActiveAthleteTab] = React.useState("all")
  const [activeScheduleTab, setActiveScheduleTab] = React.useState("all")

  const navLinks = [
    { name: "Tournament", href: "#tournament" },
    { name: "Leaderboard", href: "#" },
    { name: "Player Profile", href: "#" },
    { name: "About us", href: "#about-us" },
    { name: "Latest News", href: "#" },
    { name: "Blogs", href: "#" },
  ]

  const matches = [
    {
      type: "Men's Singles",
      players: "Player A vs Player B",
      time: "10:00 AM",
      category: "men-singles",
      image: "/placeholder.svg?height=150&width=250&text=Men's+Singles",
    },
    {
      type: "Women's Singles",
      players: "Player C vs Player D",
      time: "11:30 AM",
      category: "women-singles",
      image: "/placeholder.svg?height=150&width=250&text=Women's+Singles",
    },
    {
      type: "Men's Doubles",
      players: "Team E vs Team F",
      time: "01:00 PM",
      category: "men-doubles",
      image: "/placeholder.svg?height=150&width=250&text=Men's+Doubles",
    },
    {
      type: "Mixed Doubles",
      players: "Team G vs Team H",
      time: "02:30 PM",
      category: "mixed-doubles",
      image: "/placeholder.svg?height=150&width=250&text=Mixed+Doubles",
    },
    {
      type: "Men's Singles",
      players: "Player I vs Player J",
      time: "04:00 PM",
      category: "men-singles",
      image: "/placeholder.svg?height=150&width=250&text=Men's+Singles",
    },
    {
      type: "Women's Doubles",
      players: "Team K vs Team L",
      time: "05:30 PM",
      category: "women-doubles",
      image: "/placeholder.svg?height=150&width=250&text=Women's+Doubles",
    },
  ]

  const athletes = [
    {
      name: "Ben Johns",
      image: "/images/athletes/1.jpeg",
      bgColor: "bg-blue-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Singles",
    },
    {
      name: "Anna Leigh Waters",
      image: "/images/athletes/8.jpeg",
      bgColor: "bg-orange-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Singles",
    },
    {
      name: "Riley Newman",
      image: "/images/athletes/4.jpeg",
      bgColor: "bg-orange-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Doubles",
    },
    {
      name: "Catherine Parenteau",
      image: "/images/athletes/6.jpeg",
      bgColor: "bg-red-600",
      country: "Canada",
      flag: "https://www.colonialflag.com/cdn/shop/products/canada-flag__32353.1639690363.1280.1280.jpg?v=1673389695",
      format: "Doubles",
    },
    {
      name: "Federico Staksrud",
      image: "/images/athletes/3.jpeg",
      bgColor: "bg-teal-600",
      country: "Argentina",
      flag: "https://cdn.britannica.com/18/147118-050-7F820ED5/flag-Argentina-2010.jpg",
      format: "Singles",
    },
    {
      name: "Lea Jansen",
      image: "/images/athletes/7.jpeg",
      bgColor: "bg-teal-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Singles",
    },
    {
      name: "JW Johnson",
      image: "/images/athletes/2.jpeg",
      bgColor: "bg-blue-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Doubles",
    },
    {
      name: "Meghan Dizon",
      image: "/images/athletes/5.jpeg",
      bgColor: "bg-indigo-600",
      country: "USA",
      flag: "https://static.vecteezy.com/system/resources/previews/010/870/761/non_2x/american-flag-of-united-states-of-america-png.png",
      format: "Mixed Doubles",
    },
  ]

  const videos = [
    {
      title: "Tournament Highlights: Day 1",
      description: "Catch all the action from the opening day of the championship!",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+1",
      link: "#",
    },
    {
      title: "Player Interviews: Top Contenders",
      description: "Exclusive interviews with the leading athletes.",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+2",
      link: "#",
    },
    {
      title: "Behind the Scenes: The Making of RUC",
      description: "A look at what goes into organizing a world-class event.",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+3",
      link: "#",
    },
    {
      title: "Match Replay: Epic Final",
      description: "Relive the thrilling moments of the championship final.",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+4",
      link: "#",
    },
    {
      title: "Training Day: A Glimpse into Preparation",
      description: "See how our athletes prepare for the intense competition.",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+5",
      link: "#",
    },
    {
      title: "Fan Experience: What to Expect",
      description: "A guide to making the most of your visit to RUC.",
      thumbnail: "/placeholder.svg?height=200&width=350&text=Video+6",
      link: "#",
    },
  ]

  const filteredAthletes =
    activeAthleteTab === "all"
      ? athletes
      : athletes.filter((athlete) => athlete.format.toLowerCase() === activeAthleteTab)

  const filteredScheduleMatches =
    activeScheduleTab === "all" ? matches : matches.filter((match) => match.category === activeScheduleTab)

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

  return (
    <div className="flex flex-col min-h-[100dvh]">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60 border-b border-border/50">
        <div className="container h-16 md:h-20 flex items-center justify-between px-4 md:px-6 lg:px-8">
          <Link href="#" className="flex items-center gap-3">
            <Image
              src="/images/Black-Theme-Secondary-Logo.png"
              alt="RUC Logo"
              width={200}
              height={60}
              className="h-10 md:h-14 w-auto"
            />
          </Link>
          <div className="hidden lg:flex items-center bg-muted/50 rounded-full p-1 border border-border/30">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 xl:px-6 py-2.5 text-sm font-montserrat font-medium text-muted-foreground hover:text-foreground hover:bg-background rounded-full transition-all duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="default"
              className="hidden sm:inline-flex font-montserrat font-medium px-4 md:px-6 py-2 md:py-2.5 text-sm transition-all duration-200"
            >
              Register
            </Button>
            <Button
              variant="light-grey-outline"
              className="hidden sm:inline-flex font-montserrat font-medium px-4 md:px-6 py-2 md:py-2.5 text-sm transition-all duration-200"
            >
              Tickets
            </Button>
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-primary/20 text-primary bg-transparent w-10 h-10 md:w-12 md:h-12"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 md:h-5 md:w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background text-foreground w-80">
                <div className="flex flex-col gap-6 py-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-lg font-montserrat font-medium hover:text-primary transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Separator className="bg-border/50" />
                  <div className="flex flex-col gap-4">
                    <Button variant="default" className="font-montserrat font-medium">
                      Register
                    </Button>
                    <Button variant="light-grey-outline" className="font-montserrat font-medium">
                      Tickets
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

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
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-anton tracking-tight text-white drop-shadow-lg leading-tight">
              Where Competition Meets Culture
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto leading-relaxed px-4">
              Experience the ultimate fusion of sport, entertainment, and lifestyle at the Rise Up Championship.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 pt-4 px-4">
              <Button
                variant="default"
                className="font-montserrat font-medium px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200"
              >
                Register Now
              </Button>
              <div className="flex  gap-5">
              <Button
                variant="light-grey-outline"
                className="font-montserrat font-medium px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200"
              >
                View Schedule
              </Button>
              <Button
                variant="light-grey-outline"
                className="font-montserrat font-medium px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-200"
              >
                Get Tickets
              </Button>
            </div>
            </div>
          </div>
        </section>

        {/* Countdown Timer Strip */}
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground border-y border-primary/20"
        >
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
              <div className="flex items-center gap-3 md:gap-4">
                {/* <Image
                  src="/images/Black-Theme-Secondary-Logo.png"
                  alt="RUC Logo"
                  width={50}
                  height={50}
                  className="h-8 md:h-10 w-auto opacity-90"
                /> */}
                <div className="text-center lg:text-left">
                  <h3 className="text-base md:text-lg lg:text-2xl xl:text-3xl font-anton tracking-tight leading-tight">
                    THE GRAND SLAM 2025
                  </h3>
                  <p className="font-montserrat opacity-90 leading-tight text-sm md:text-base lg:text-lg">
                    Upcoming Tournament
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
                <div className="text-center bg-white/15 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-anton font-bold leading-none">46</div>
                  <div className="text-xs font-montserrat tracking-wider opacity-90 mt-1">Days</div>
                </div>
                <div className="text-center bg-white/15 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-anton font-bold leading-none">17</div>
                  <div className="text-xs font-montserrat tracking-wider opacity-90 mt-1">Hours</div>
                </div>
                <div className="text-center bg-white/15 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-anton font-bold leading-none">31</div>
                  <div className="text-xs font-montserrat tracking-wider opacity-90 mt-1">Minutes</div>
                </div>
                <div className="text-center bg-white/15 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-anton font-bold leading-none">45</div>
                  <div className="text-xs font-montserrat tracking-wider opacity-90 mt-1">Second</div>
                </div>
              </div>

              <div className="flex items-center">
                <Button
                  variant="white"
                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-xs md:text-sm tracking-wide shadow-lg transition-all duration-200"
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
          className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
        >
          <div className="container px-4 md:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-stretch">
              <div
                className="lg:col-span-3 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
                style={{ backgroundImage: "url('/images/padel-player-action.jpeg')" }}
              >
                <div className="absolute inset-0 bg-black/50 z-0"></div>

                <div className="relative z-10">
                  <p className="text-white font-montserrat font-semibold tracking-widest text-sm md:text-base">
                    SEPT 26–28, 2025
                  </p>
                  <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white uppercase tracking-wider leading-none mt-2">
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
                      variant="default"
                      className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-xs md:text-sm tracking-wide transition-all duration-200"
                    >
                      Register Now
                    </Button>
                    <div className="flex gap-5">
                    <Button
                      variant="white"
                      className=" w-full font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-xs md:text-sm tracking-wide shadow-lg transition-all duration-200"
                    >
                      Details
                    </Button>
                  
                    <Button
                      variant="light-grey-outline"
                      className="w-full font-montserrat font-medium px-6 md:px-8 py-2 md:py-3 text-xs md:text-sm tracking-wide transition-all duration-200"
                    >
                      Tickets
                    </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-black rounded-2xl p-4 md:p-6 flex flex-col relative text-white border border-gray-800">
                <div className="absolute top-3 md:top-4 right-3 md:right-4 bg-white text-black text-xs font-bold uppercase px-2 md:px-3 py-1 md:py-1.5 rounded-full">
                  Upcoming
                </div>

                <div className="flex-grow ">
                  <h3 className="w-[70%] mb-3 font-anton text-xl md:text-l uppercase tracking-wider">Men's R32 | Center Court | Followed by</h3>
                  {/* <p className="text-xs text-gray-400 uppercase tracking-wider border-b border-gray-700 pb-2 mb-4">
                    Men's R32 | Center Court | Followed by
                  </p> */}

                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-4 md:w-5 h-2 md:h-3 bg-[#009639]"></div>
                          <span className="font-semibold tracking-wider text-sm md:text-base">NOGUEIRA</span>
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
                          <span className="font-semibold tracking-wider text-sm md:text-base">FASSIO GOYENCHE</span>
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
                          <span className="font-semibold tracking-wider text-sm md:text-base">VIRSEDA</span>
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
                          <span className="font-semibold tracking-wider text-sm md:text-base">OSORO</span>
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
                    className="w-full font-bold tracking-wider transition-all duration-200 text-xs md:text-sm"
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
        <section id="about-us" className="relative w-full py-6 md:py-48 lg:py-48 xl:py-8 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2149434129.jpg-Pl5IGdae4lH1gbGuql6IiT1Fk3J2CG.jpeg"
              alt="Aerial view of pickleball court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-blue-900/85"></div>
          </div>

          <div className="relative z-10 container px-4 md:px-6 lg:px-8 max-w-5xl mx-auto">
            <Card className="bg-black/40 backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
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
        </section>

        {/* Schedule Section */}
        <section id="schedule" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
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
        </section>

        {/* Athletes Section */}
        <section id="athletes" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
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
        </section>

        {/* Visitors Section */}
        <section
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
        </section>

        {/* Videos Section */}
        <section id="videos" className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-background">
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
        </section>

        {/* Partners & Sponsors Section */}
        <section id="partners-sponsors" className="w-full pb-12 md:pb-16 lg:pb-28 xl:pb-36 bg-background">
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
                      className="flex justify-center items-center p-4 md:p-6 bg-card rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300"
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
        </section>

        
        {/* Live Channels Section */}
        <section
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
        </section>
      </main>

      {/* Footer */}
      {/* <footer className="bg-background text-foreground">
        <div className="border-t border-border/20">
          <div className="container px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
              <div className="lg:col-span-1 space-y-4 md:space-y-6">
                <Link href="#" className="inline-block">
                  <Image
                    src="/images/Black-Theme-Secondary-Logo.png"
                    alt="RUC Logo"
                    width={180}
                    height={60}
                    className="h-10 md:h-12 w-auto"
                  />
                </Link>
                <p className="text-muted-foreground font-montserrat leading-relaxed max-w-sm text-sm md:text-base">
                  Where competition meets culture. Experience the ultimate fusion of sport, entertainment, and
                  lifestyle.
                </p>
                <div className="flex items-center gap-3 md:gap-4">
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <svg className="w-4 md:w-5 h-4 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <svg className="w-4 md:w-5 h-4 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                    </svg>
                  </Link>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <svg className="w-4 md:w-5 h-4 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                <div className="space-y-3 md:space-y-4">
                  <h4 className="font-anton text-base md:text-lg uppercase tracking-wider text-foreground">
                    Tournament
                  </h4>
                  <ul className="space-y-2 md:space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Schedule
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Results
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Leaderboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Registration
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <h4 className="font-anton text-base md:text-lg uppercase tracking-wider text-foreground">Players</h4>
                  <ul className="space-y-2 md:space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Profiles
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Rankings
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Statistics
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Hall of Fame
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <h4 className="font-anton text-base md:text-lg uppercase tracking-wider text-foreground">Media</h4>
                  <ul className="space-y-2 md:space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Live Stream
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Highlights
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        News
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Gallery
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <h4 className="font-anton text-base md:text-lg uppercase tracking-wider text-foreground">Support</h4>
                  <ul className="space-y-2 md:space-y-3">
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Contact
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        FAQ
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Tickets
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-montserrat text-sm md:text-base"
                      >
                        Venue Info
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-border/20 bg-muted/30">
          <div className="container px-4 md:px-6 lg:px-8 py-4 md:py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
              <p className="text-xs md:text-sm text-muted-foreground font-montserrat text-center md:text-left">
                © 2025 Rise Up Championship. All rights reserved.
              </p>
              <div className="flex items-center gap-4 md:gap-6">
                <Link
                  href="#"
                  className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors font-montserrat"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors font-montserrat"
                >
                  Terms of Service
                </Link>
                <Link
                  href="#"
                  className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors font-montserrat"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>


        
      </footer> */}

      <footer className="bg-background text-foreground">
        <div className="container px-4 md:px-6 lg:px-8 py-8 md:py-16">
          <div className="flex lg:flex-row justify-between items-center gap-8 lg:gap-16 md:border-none border-b-2 border-primary">
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <Link href="#" className="inline-block">
                <Image
                  src="/images/Black-Theme-Secondary-Logo.png"
                  alt="RUC Logo"
                  width={180}
                  height={60}
                  className="h-12 md:h-14 w-auto"
                />
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <Link 
                href="#" 
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              ><Youtube className="h-5 w-5"/>
              </Link>
              <Link 
                href="#" 
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              ><Instagram className="h-5 w-5"/>
              </Link>
              <Link 
                href="#" 
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              > <Twitter  className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              ><Facebook  className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>


            {/* Navigation Links - Horizontal Layout */}
            <div className="flex-grow container">
              <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-4 lg:gap-6 md:mb-0 mb-5">
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                > 
                  Tournament
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >Leaderboard
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >
                  About us
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >Player Profile
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >Latest News
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >
                  Blogs
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors font-medium text-sm tracking-wide"
                >
                  Terms of Service
                </Link>
              </nav>
            </div>

        {/* Bottom Section with Copyright */}
          <div className="container px-4 md:px-6 lg:px-8 py-4 md:border-none border border-top">
            <div className="flex flex-col md:flex-row  items-center md:gap-6">
              <p className="text-sm text-gray-400 text-center md:text-left">
                © Copyright 2025 Rise Up Championship, Inc. 
              </p>
              <p className="text-sm text-gray-400 text-center md:text-left">
                All rights reserved
              </p>
            </div>
          </div>
      </footer>

      
                <div className="marquee-container">
        <div className="marquee-content">
            <span className="marquee-text">Rise Up Champions</span>
            <span className="marquee-text">Rise Up Champions</span>
            <span className="marquee-text">Rise Up Champions</span>
        </div>
    </div>
    </div>
  )
}
