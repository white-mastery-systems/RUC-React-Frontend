"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface Sponsor {
  name: string;
  logo: string;
  website?: string;
}

interface SportSponsorsProps {
  sponsors: Sponsor[];
  sectionTitle?: string;
}

export default function SportSponsors({
  sponsors,
  sectionTitle = "Our Sponsors",
}: SportSponsorsProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  if (!sponsors || sponsors.length === 0) return null;

  // Categorize sponsors
  const titleSponsors = sponsors.filter((s) => s.name.toLowerCase().includes("title"));
  const associateSponsors = sponsors.filter(
    (s) => !s.name.toLowerCase().includes("title") && !s.name.toLowerCase().includes("partner")
  );
  const partners = sponsors.filter((s) => s.name.toLowerCase().includes("partner"));

  // For now, treat all as general sponsors since we don't have type field
  const allSponsors = sponsors;

  const SponsorCard = ({ sponsor }: { sponsor: Sponsor }) => {
    const content = (
      <div className="group relative bg-white rounded-xl md:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 md:p-6 flex items-center justify-center min-h-[120px] md:min-h-[150px] border border-gray-200 hover:border-primary/30">
        {sponsor.logo ? (
          <Image
            src={getMediaUrl(sponsor.logo)}
            alt={sponsor.name}
            width={200}
            height={100}
            className="object-contain max-h-[80px] md:max-h-[100px] w-auto grayscale group-hover:grayscale-0 transition-all duration-300"
          />
        ) : (
          <div className="text-center">
            <p className="text-lg md:text-xl font-montserrat font-semibold text-gray-700">
              {sponsor.name}
            </p>
          </div>
        )}
      </div>
    );

    if (sponsor.website) {
      return (
        <Link href={sponsor.website} target="_blank" rel="noopener noreferrer">
          {content}
        </Link>
      );
    }

    return content;
  };

  return (
    <section
      id="sponsors"
      className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-primary-foreground">
      <div className="container px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 md:mb-8 text-center">
            {sectionTitle}
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          {/* Title Sponsors (if any) */}
          {titleSponsors.length > 0 && (
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-anton text-foreground mb-6 text-center">
                Title Sponsor
              </h3>
              <div className="max-w-md mx-auto">
                {titleSponsors.map((sponsor, index) => (
                  <SponsorCard key={index} sponsor={sponsor} />
                ))}
              </div>
            </div>
          )}

          {/* All Sponsors Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {allSponsors.map((sponsor, index) => (
              <SponsorCard key={index} sponsor={sponsor} />
            ))}
          </div>

          {/* Associate Sponsors (if categorized) */}
          {associateSponsors.length > 0 && titleSponsors.length > 0 && (
            <div className="mt-12 md:mt-16">
              <h3 className="text-xl md:text-2xl font-anton text-foreground mb-6 text-center">
                Associate Sponsors
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {associateSponsors.map((sponsor, index) => (
                  <SponsorCard key={index} sponsor={sponsor} />
                ))}
              </div>
            </div>
          )}

          {/* Partners (if any) */}
          {partners.length > 0 && (
            <div className="mt-12 md:mt-16">
              <h3 className="text-xl md:text-2xl font-anton text-foreground mb-6 text-center">
                Partners
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {partners.map((sponsor, index) => (
                  <SponsorCard key={index} sponsor={sponsor} />
                ))}
              </div>
            </div>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}