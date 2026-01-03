"use client"

import React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PosterCard } from "@/utils/home-api"

interface TournamentDetailsProps {
  posterCards?: PosterCard[]
}

export default function TournamentDetails({ posterCards = [] }: TournamentDetailsProps) {
  // Format date for display
  const formatDate = (dateTime: string) => {
    if (!dateTime) return ""
    const date = new Date(dateTime)
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    }
    return date.toLocaleDateString('en-US', options).replace(',', '–').toUpperCase()
  }

  // Get full image URL
  const getImageUrl = (imageUrl: string) => {
    if (!imageUrl) return "/images/padel-player-action.jpeg"
    if (imageUrl.startsWith('http')) return imageUrl
    return `${process.env.NEXT_PUBLIC_API_BASE_URL}/${imageUrl}`
  }

  // Determine grid layout based on number of cards
  const getGridClass = () => {
    const cardCount = posterCards.length
    
    if (cardCount === 1) {
      // Single card - centered
      return "grid place-items-center"
    } else if (cardCount === 2) {
      // Two cards - half and half
      return "grid lg:grid-cols-2 gap-6 md:gap-8"
    } else {
      // Three or more cards - 3 columns
      return "grid lg:grid-cols-6 gap-6 md:gap-8"
    }
  }

  // Get individual card column span
  const getCardClass = () => {
    const cardCount = posterCards.length
    
    if (cardCount === 1) {
      return "lg:col-span-2 max-w-2xl w-full" // Centered with max width
    } else if (cardCount === 2) {
      return "" // Default grid behavior
    } else {
      return "lg:col-span-2" // 3 cards per row (6 columns / 2 = 3 cards)
    }
  }

  // Show only first 3 cards
  const displayCards = posterCards.slice(0, 3)

  return (
    <section
      id="tournaments"
      className="pb-12 md:pb-16 lg:pb-20 xl:pb-20 bg-white"
    >
      <div className="space-y-4 md:space-y-6">
        <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
          HOW RUC WORKS
        </h2>

        <div className="max-w-4xl mx-auto">
          <p className="text-center text-base font-montserrat text-black mb-16">
            Rise Up Championship (RUC) is a high-stakes pro pickleball league
            where top-ranked players and elite team owners compete across a
            thrilling season for the sport's most coveted trophy, redefining how
            the game is played, watched, and experienced
          </p>
        </div>
      </div>

      <div className="container-fluid px-4 md:px-6 lg:px-8 bg-white">
        {displayCards.length > 0 ? (
          <div className={`${getGridClass()} items-stretch`}>
            {displayCards.map((card, index) => (
              <div
                key={card._id || index}
                className={`${getCardClass()} relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center`}
                style={{
                  backgroundImage: `url('${getImageUrl(card.imageUrl)}')`,
                }}
              >
                <div className="absolute inset-0 bg-black/50 z-0"></div>

                <div className="relative z-10">
                  {card.dateTime && (
                    <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                      {formatDate(card.dateTime)}
                    </p>
                  )}
                  <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white uppercase mt-2">
                    {card.title || "TOURNAMENT"}
                  </h2>
                </div>

                <div className="relative z-10">
                  <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg leading-relaxed">
                    {card.description || "Join us for an exciting tournament experience!"}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                    <Button className="bg-primary hover:bg-primary text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                      Register Now
                    </Button>
                    <div className="flex gap-5">
                      <Button
                        variant="white"
                        className="w-full font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base shadow-lg transition-all duration-200"
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[400px]">
            <p className="text-gray-500 text-center text-lg">
              No tournaments available at the moment
            </p>
          </div>
        )}
      </div>
    </section>
  )
}