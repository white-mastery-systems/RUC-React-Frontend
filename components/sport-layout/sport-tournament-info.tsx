"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface TournamentInfoProps {
  title: string;
  subtitle: string;
  description: string;
  dates: string;
  location: {
    venue: string;
    address: string;
  };
  registrationDeadline: string;
  bannerImage: string;
  drawsLink?: string;
  playersLink?: string;
}

export default function SportTournamentInfo({
  title,
  subtitle,
  description,
  dates,
  location,
  registrationDeadline,
  bannerImage,
  drawsLink,
  playersLink,
}: TournamentInfoProps) {
  return (
    <section
      id="tournaments"
      className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
      <AnimatedSection>
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-stretch">
            <div
              className="lg:col-span-3 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: `url('${bannerImage}')`,
                backgroundPosition: "center top",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}>
              <div className="absolute inset-0 bg-black/40 z-0"></div>

              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold tracking-widest text-sm md:text-base">
                  {subtitle}
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white uppercase mt-2">
                  {title}
                </h2>
              </div>

              <div className="relative z-10">
                <p className="text-white/90 text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                  {description}
                </p>
                {(drawsLink || playersLink) && (
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-6">
                    {drawsLink && (
                      <Link href={drawsLink}>
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          View Draws
                        </Button>
                      </Link>
                    )}
                    {playersLink && (
                      <Link href={playersLink}>
                        <Button
                          variant="white"
                          className="font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base lg:text-lg shadow-lg transition-all duration-200">
                          View Players
                        </Button>
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-2 bg-primary-foreground rounded-2xl p-6 text-white border border-gray-800 space-y-5">
              <h3 className="text-xl md:text-3xl font-anton uppercase border-b border-primary/30 pb-2">
                Tournament Details
              </h3>

              <div className="rounded-xl p-4 border border-primary/30">
                <p className="uppercase text-gray-300 font-semibold text-sm">
                  Tournament Dates
                </p>
                <p className="text-gray-400 text-sm mt-1">{dates}</p>
              </div>

              <div className="rounded-xl p-4 border border-primary/30">
                <p className="uppercase text-gray-300 font-semibold text-sm">
                  Location
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  {location.venue}
                  <br />
                  {location.address}
                </p>
              </div>

              <div className="rounded-xl p-4 border border-primary/30">
                <p className="uppercase text-gray-300 font-semibold text-sm">
                  Registration Deadline
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  {registrationDeadline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}