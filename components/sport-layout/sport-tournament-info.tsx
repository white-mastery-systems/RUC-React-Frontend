"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface TournamentInfo {
  name: string;
  shortName?: string;
  description?: string;
  tagline?: string;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  venue: string;
  venueDetails: string;
}

interface TournamentSection {
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  imageUrl?: string;
}

interface SportTournamentInfoProps {
  info: TournamentInfo;
  section: TournamentSection;
}

export default function SportTournamentInfo({
  info,
  section,
}: SportTournamentInfoProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  // Format dates
  const formatDateRange = () => {
    if (!info.startDate || !info.endDate) return "";
    
    const start = new Date(info.startDate);
    const end = new Date(info.endDate);
    
    const startDay = start.getDate();
    const endDay = end.getDate();
    const month = start.toLocaleString('default', { month: 'long' });
    const year = start.getFullYear();
    
    if (startDay === endDay) {
      return `${month} ${startDay}, ${year}`;
    }
    
    return `${month} ${startDay}–${endDay}, ${year}`;
  };

  const formatRegistrationDeadline = () => {
    if (!info.registrationDeadline) return "";
    
    const date = new Date(info.registrationDeadline);
    const month = date.toLocaleString('default', { month: 'long' });
    const day = date.getDate();
    const year = date.getFullYear();
    
    return `${month} ${day}, ${year}`;
  };

  const bannerImage = section.imageUrl ? getMediaUrl(section.imageUrl) : "/images/pb-banner1.jpg";

  return (
    <section
      id="tournaments"
      className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
      <AnimatedSection>
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-stretch">
            {/* Left Banner */}
            <div
              className="lg:col-span-3 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: `url('${bannerImage}')`,
                backgroundPosition: "center top",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}>
              <div className="absolute inset-0 bg-black/40 z-0"></div>

              {/* Top Content */}
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold tracking-widest text-sm md:text-base">
                  {formatDateRange()}
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white uppercase mt-2">
                  {info.shortName || info.name}
                </h2>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10">
                {info.description && (
                  <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                    {info.description}
                  </p>
                )}
                {(section.primaryButtonText || section.secondaryButtonText) && (
                  <div className="flex flex-wrap gap-3 md:gap-4 mt-4 md:mt-6">
                    {section.primaryButtonText && section.primaryButtonLink && (
                      <Link href={section.primaryButtonLink}>
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-4 sm:px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 whitespace-nowrap">
                          {section.primaryButtonText}
                        </Button>
                      </Link>
                    )}
                    {section.secondaryButtonText && section.secondaryButtonLink && (
                      <Link href={section.secondaryButtonLink}>
                        <Button
                          variant="white"
                          className="font-montserrat font-bold px-4 sm:px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200 whitespace-nowrap">
                          {section.secondaryButtonText}
                        </Button>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-2 bg-primary-foreground rounded-2xl p-6 text-white border border-gray-800 space-y-5">
              <h3 className="text-xl md:text-3xl font-anton uppercase border-b border-primary/30 pb-2">
                Tournament Details
              </h3>

              {/* Tournament Dates */}
              {formatDateRange() && (
                <div className="rounded-xl p-4 border border-primary/30">
                  <p className="uppercase text-gray-300 font-semibold text-sm">
                    Tournament Dates
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {formatDateRange()}
                  </p>
                </div>
              )}

              {/* Location */}
              {info.venue && (
                <div className="rounded-xl p-4 border border-primary/30">
                  <p className="uppercase text-gray-300 font-semibold text-sm">
                    Location
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {info.venueDetails || info.venue}
                  </p>
                </div>
              )}

              {/* Registration Deadline */}
              {formatRegistrationDeadline() && (
                <div className="rounded-xl p-4 border border-primary/30">
                  <p className="uppercase text-gray-300 font-semibold text-sm">
                    Registration Deadline
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {formatRegistrationDeadline()}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}