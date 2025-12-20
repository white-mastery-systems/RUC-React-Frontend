"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Footer from "@/app/footer/page"
import Header from "@/app/header/page"
import type React from "react"
import { useEffect, useState } from "react"
import { CalendarDays } from "lucide-react"
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { getTournaments, type Tournament as TournamentType } from "@/utils/services"


interface Tournament {
  _id: string
  logo: string
  name: string
  dates: string
  venue: string
  location: string
  points?: string
  status?: "upcoming" | "completed" | "ongoing"
}


export default function PickleballPage() {
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        setLoading(true)
        const data = await getTournaments()
        setTournaments(data)
      } catch (err: any) {
        console.error(err)
        setError("Failed to load tournaments. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchTournaments()
  }, [])


  // Filter and search functions
const getFilteredTournaments = () => {
  if (!Array.isArray(tournaments)) return [];

  return tournaments.filter((tournament) => {
    // Only show tournaments with status "Active"
    if (tournament.status !== "Active") return false;

    const yearMatch = selectedYear === "all" || tournament.year === selectedYear;
    const searchMatch =
      searchQuery === "" ||
      tournament.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tournament.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tournament.venue.toLowerCase().includes(searchQuery.toLowerCase());

    return yearMatch && searchMatch;
  });
};

  const getFilteredTournamentsByMonth = () => {
    const filtered = getFilteredTournaments()
    const groupedByMonth = {}

    filtered.forEach((tournament) => {
      const monthYear = `${tournament.month} ${tournament.year}`
      if (!groupedByMonth[monthYear]) {
        groupedByMonth[monthYear] = []
      }
      groupedByMonth[monthYear].push(tournament)
    })

    return Object.entries(groupedByMonth)
      .map(([month, tournaments]) => ({ month, tournaments }))
      .sort((a, b) => {
        // Sort by year first, then by month
        const [monthA, yearA] = a.month.split(" ")
        const [monthB, yearB] = b.month.split(" ")

        if (yearA !== yearB) {
          return Number.parseInt(yearB) - Number.parseInt(yearA) // Newer years first
        }

        const monthOrder = [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ]
        return monthOrder.indexOf(monthA) - monthOrder.indexOf(monthB)
      })
  }

  return (
    <div className="flex flex-col min-h-[100dvh] theme-pickleball">
      <Header />
      <main className="flex-1">
        {/* Tournament Listing Section */}
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                    Tournament Listings
                  </h2>

                  <div className="max-w-4xl mx-auto px-5">
                    <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black mb-8">
                      Discover upcoming and past pickleball tournaments across the country
                    </p>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-primary border border-primary/20 rounded-xl shadow-lg p-6 space-y-4 md:space-y-0 md:flex md:items-end md:justify-between md:gap-6">
                  <div className="flex flex-wrap gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary-foreground block">Year</label>
                      <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="bg-white text-black p-2 border border-primary/30 rounded-lg focus:outline-none 
                        focus:ring-2 focus:ring-primary focus:border-transparent min-w-24"
                      >
                        <option value="all">All</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                        {/* <option value="2023">2023</option>
                        <option value="2022">2022</option> */}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary-foreground block">Status</label>
                      <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="bg-white text-black p-2 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-w-32"
                      >
                        <option value="all">All</option>
                        <option value="upcoming">Upcoming</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-1 max-w-md">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary-foreground">Search</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search tournaments..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="bg-white text-black w-full px-4 py-2 pr-10 border border-primary/30
                           rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tournament Listings by Month */}
                <div className="space-y-8 ">
                  {getFilteredTournamentsByMonth().map(({ month, tournaments }) => (
                    <div key={month} className="space-y-2">
                      <div className="bg-primary-foreground text-primary px-6 py-3 rounded-lg">
                        <h3 className="font-anton text-lg md:text-xl uppercase">{month}</h3>
                      </div>

                      <div className="space-y-4">
                        {tournaments.map(
                          (tournament:TournamentType) => (
                            <Card
                              key={tournament._id}
                              className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                            >
                              <CardContent className="p-6">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                  <div className="flex items-start gap-4">
                                    <img src="/images/RUC-logo.png" alt="RUC" className="w-16 h-16 object-contain" />

                                    <div className="space-y-2 flex-1">
                                      <div className="flex items-center gap-2 text-sm text-primary-foreground font-medium">
                                        <CalendarDays className="w-4 h-4" />
                                        {tournament.dates}
                                      </div>

                                      <h4 className="font-anton text-lg md:text-xl text-gray-900 uppercase leading-tight">
                                        {tournament.name}
                                      </h4>

                                      <div className="space-y-1 text-sm text-gray-600">
                                        <p className="font-medium">{tournament.venue}</p>
                                        <p>{tournament.location}</p>
                                        {tournament.points && (
                                          <p className="font-semibold text-primary">{tournament.points} PTS</p>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row lg:gap-3 lg:min-w-max">
                                    <Link href={`/pickleball/pickleball-tournament-details/${tournament._id}`}>
                                      <Button
                                        variant="default"
                                        className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200"
                                      >
                                        Details
                                      </Button>
                                    </Link>

                                    {/* {tournament.status === "upcoming" && (
                                      <>
                                        <Button
                                          variant="default"
                                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg 
                    shadow-lg transition-all duration-200 bg-primary-foreground text-primary
                     hover:bg-primary-foreground hover:text-primary">
                                          Tickets
                                        </Button>

                                        <Button
                                          variant="outline"
                                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg 
                    shadow-lg transition-all duration-200 border-primary-foreground text-primary-foreground
                     hover:bg-primary-foreground hover:text-primary bg-transparent">
                                          Play
                                        </Button>
                                      </>
                                    )} */}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ),
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {getFilteredTournamentsByMonth().length === 0 && (
                  <div className="text-center py-12">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
                        <CalendarDays className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-anton text-xl text-gray-900 uppercase mb-2">No Tournaments Found</h3>
                        <p className="text-gray-500">
                          No tournaments found matching your criteria. Try adjusting your filters or search terms.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
