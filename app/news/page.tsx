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
import { axiosInstance } from "@/utils/axiosInstance"

interface News {
  _id: string;
  image: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  location: string;
  url: string;
  type: "events" | "sports";
}


export default function NewsPage() {
  const [selectedType, setSelectedType] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [news, setNews] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

const fetchNews = async () => {
    try {
     setLoading(true)
     const res = await axiosInstance.get("/web/news/list", {
        params: {
          search: searchQuery,
          listType: selectedType === "all" ? "all" : selectedType,
          skip: 0,
          limit: 50,
        },  
     });
    const mapped = res.data.data.list.map((item: any) => ({
      _id: item._id,
      image: item.imageUrl, // API → UI key
      title: item.name,     // API → UI key
      description: item.description,
      date: `${formatDate(item.newsStartDate)} - ${formatDate(item.newsEndDate)}`,
      venue: item.venue,
      location: "", // API does not have location
      url:`/news/${item.pageurl}`,
      type: item.newsType,
    }));

    setNews(mapped);
   } catch (error) {
      console.error("News API Error:", error);
    } finally {
      setLoading(false);
    }
  }
const formatDate = (date: string) => {
  const d = new Date(date);
  return `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
};


  useEffect(() => {
    fetchNews()
  }, [selectedType, searchQuery])

  // Filter and search functions
  const getFilteredNews = () => {
    if (!Array.isArray(news)) return []

    return news.filter((news) => {
      const typeMatch = selectedType === "all" || news.type === selectedType
      const searchMatch =
        searchQuery === "" ||
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.venue?.toLowerCase().includes(searchQuery.toLowerCase())

      return typeMatch && searchMatch
    })
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        {/* News Listing Section */}
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                   Latest News & Updates
                  </h2>

                  <div className="max-w-4xl mx-auto px-5">
                    <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black mb-8">
                      Stay informed with the latest announcements, stories, and important updates.
                    </p>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border border-primary/20 rounded-xl shadow-lg p-6 space-y-4 md:space-y-0 md:flex md:items-end md:justify-between md:gap-6">
                  <div className="flex flex-wrap gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary-foreground block">Type</label>
                      <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="bg-white text-black p-2 border border-primary/30 rounded-lg focus:outline-none 
                        focus:ring-2 focus:ring-primary focus:border-transparent min-w-32"
                      >
                        <option value="all">All</option>
                        <option value="events">Events</option>
                        <option value="sports">Sports</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex-1 max-w-md">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-primary-foreground">Search</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search News..."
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

                {/* Loading State */}
                {loading && (
                  <div className="text-center py-12">
                    <p className="text-gray-600 font-montserrat">Loading News...</p>
                  </div>
                )}

                {/* Error State */}
                {error && (
                  <div className="text-center py-12">
                    <p className="text-red-600 font-montserrat">{error}</p>
                  </div>
                )}

                {/* news List */}
                {!loading && !error && (
                  <div className="space-y-4">
                    {getFilteredNews().map((news: News) => (
                      <Card
                        key={news._id}
                        className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
                      >
                        <CardContent className="p-6">
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                            <div className="flex items-center gap-6 flex-1">
                              <img 
                                src={news.image} 
                                alt={news.title} 
                                className="w-24 h-24 md:w-32 md:h-32 lg:w-80 lg:h-48 object-cover rounded-lg flex-shrink-0" 
                              />

                              <div className="space-y-2 flex-1 items-center">
                                <div className="flex items-center gap-2 text-sm text-primary-foreground font-medium">
                                  <CalendarDays className="w-4 h-4" />
                                  {news.date}
                                </div>

                                <h4 className="font-anton text-lg md:text-2xl text-gray-900 uppercase leading-tight">
                                  {news.title}
                                </h4>

                                <div className="space-y-1 text-sm text-gray-600">
                                  {news.venue && <p className="font-medium">{news.venue}</p>}
                                  {news.location && <p>{news.location}</p>}
                                </div>

                                {news.description && (
                                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{news.description}</p>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row lg:gap-3 lg:min-w-max lg:self-center">
                              <Link href={news.url}>
                                <Button
                                  variant="default"
                                  className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 whitespace-nowrap"
                                >
                                  Details
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* No Results Found */}
                {!loading && !error && getFilteredNews().length === 0 && (
                  <div className="text-center py-12">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
                        <CalendarDays className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-anton text-xl text-gray-900 uppercase mb-2">No News Found</h3>
                        <p className="text-gray-500 font-montserrat">
                          No News found matching your criteria. Try adjusting your filters or search terms.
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