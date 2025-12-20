"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Footer from "@/app/footer/page"
import Header from "@/app/header/page"
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { CalendarDays, MapPin, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const formatDate = (date: string) => {
    const d = new Date(date)
    const options: Intl.DateTimeFormatOptions = { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    }
    return d.toLocaleDateString('en-US', options)
  }

  // Mock data for design display
  const news = {
    _id: params.id,
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    name: "Annual Sports Meet 2024",
    description: "Join us for the most exciting sports event of the year! This annual sports meet brings together athletes from across the region to compete in various sporting disciplines. Experience the thrill of competition, witness outstanding athletic performances, and celebrate the spirit of sportsmanship.",
    newsStartDate: "2024-12-15T00:00:00Z",
    newsEndDate: "2024-12-20T00:00:00Z",
    venue: "National Sports Stadium",
    newsType: "sports" as const,
    content: "The Annual Sports Meet 2024 promises to be an unforgettable experience for all participants and spectators. This year's event features enhanced facilities, new sporting categories, and exciting entertainment programs. Whether you're an athlete, sports enthusiast, or just looking for a fun day out with family, this event has something for everyone. Don't miss this opportunity to be part of sporting excellence!",
    highlights: [
      "Opening ceremony with special guests",
      "Multiple sporting categories including track and field, swimming, and team sports",
      "Awards ceremony for outstanding performances",
      "Food stalls and entertainment zones",
      "Live music performances"
    ],
    additionalImages: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800",
            "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800",
    ]
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: news.name,
        text: news.description,
        url: window.location.href,
      })
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        {/* Hero Section with Image */}
        <section className="w-full py-8 md:py-12 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              {/* Back Button */}
              <div className="mb-6">
                <Link href="/news">
                  <Button 
                    variant="outline" 
                    className="font-montserrat font-semibold text-sm md:text-base bg-black text-white border-black hover:bg-gray-800"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to News
                  </Button>
                </Link>
              </div>

              {/* News Type Badge */}
              <div className="mb-4">
                <span className="inline-block bg-gradient-to-r from-primary to-[#101131] text-white px-4 py-2 rounded-full text-sm font-bold font-montserrat uppercase">
                  {news.newsType}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-anton text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black uppercase mb-6 leading-tight">
                {news.name}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-700">
                  <CalendarDays className="w-5 h-5 text-primary" />
                  <span className="font-montserrat font-semibold text-sm md:text-base">
                    {formatDate(news.newsStartDate)} - {formatDate(news.newsEndDate)}
                  </span>
                </div>
                
                {news.venue && (
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="font-montserrat font-semibold text-sm md:text-base">
                      {news.venue}
                    </span>
                  </div>
                )}

                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleShare}
                  className="font-montserrat font-semibold bg-black text-white border-black hover:bg-gray-800"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>

              {/* Featured Image */}
              <div className="mb-12">
                <img
                  src={news.imageUrl}
                  alt={news.name}
                  className="w-full h-[300px] md:h-[400px] lg:h-[400px] xl:h-[500px] object-cover rounded-xl shadow-2xl"
                />
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Content Section */}
        <section className="w-full py-12 md:py-16 bg-white">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <Card className="shadow-none py-0 bg-white border-0">
                <CardContent className="p-0">

                  {/* Event Information Card */}
                  <div className="bg-gradient-to-r from-primary to-[#101131] text-white rounded-xl p-6 md:p-8 mb-8">
                    <h3 className="font-anton text-xl md:text-2xl uppercase mb-4">
                      Event Information
                    </h3>
                    <div className="space-y-3 font-montserrat">
                      <div className="flex items-start gap-3">
                        <CalendarDays className="w-5 h-5 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-sm uppercase mb-1">Date</p>
                          <p className="text-base">
                            {formatDate(news.newsStartDate)} - {formatDate(news.newsEndDate)}
                          </p>
                        </div>
                      </div>
                      
                      {news.venue && (
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-bold text-sm uppercase mb-1">Venue</p>
                            <p className="text-base">{news.venue}</p>
                          </div>
                        </div>
                      )}

                      {/* <div className="flex items-start gap-3">
                        <svg 
                          className="w-5 h-5 mt-1 flex-shrink-0" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth="2" 
                            d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                          />
                        </svg>
                        <div>
                          <p className="font-bold text-sm uppercase mb-1">Type</p>
                          <p className="text-base capitalize">{news.newsType}</p>
                        </div>
                      </div> */}
                    </div>
                  </div>

                  {/* Description */}
                  {news.description && (
                    <div className="mb-8">
                      <h2 className="font-anton text-2xl md:text-3xl text-black uppercase mb-4">
                        Overview
                      </h2>
                      <p className="font-montserrat text-base md:text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                        {news.description}
                      </p>
                    </div>
                  )}

                  {/* Additional Content */}
                  {news.content && (
                    <div className="mb-8">
                      <h2 className="font-anton text-2xl md:text-3xl text-black uppercase mb-4">
                        Details
                      </h2>
                      <p className="font-montserrat text-base md:text-lg text-gray-700 leading-relaxed">
                        {news.content}
                      </p>
                    </div>
                  )}

                  {/* Event Highlights */}
                  {news.highlights && news.highlights.length > 0 && (
                    <div className="mb-8">
                      <h2 className="font-anton text-2xl md:text-3xl text-black uppercase mb-4">
                        Event Highlights
                      </h2>
                      <ul className="space-y-3 font-montserrat text-base md:text-lg text-gray-700">
                        {news.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="text-primary text-xl mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}



                  {/* Additional Images Gallery */}
                  {news.additionalImages && news.additionalImages.length > 0 && (
                    <div className="mt-12">
                      <h2 className="font-anton text-2xl md:text-3xl text-black uppercase mb-6">
                        Media
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {news.additionalImages.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`${news.name} - Image ${index + 1}`}
                            className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Back to News Button */}
              <div className="text-center mt-12">
                <Link href="/news">
                  <Button 
                    size="lg"
                    className="font-montserrat font-bold px-8 py-3 text-base md:text-lg shadow-lg bg-black text-white hover:bg-gray-800"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to All News
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}