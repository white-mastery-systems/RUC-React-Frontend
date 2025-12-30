"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface HandbookDetail {
  heading: string;
  subHeading: string;
  description?: string;
  imageUrl?: string;
  handBookUrl?: string;
  points?: string[];
  buttonText?: string;
  buttonLink?: string;
}

interface SportVisitorInfoProps {
  handbooks: HandbookDetail[];
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function SportVisitorInfo({
  handbooks,
  sectionTitle = "Visitor Information",
  sectionSubtitle = "Everything you need for an unforgettable tournament experience",
}: SportVisitorInfoProps) {
  // Helper function to get full URL for media files
  const getMediaUrl = (mediaPath: string) => {
    if (!mediaPath) return "";
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    if (mediaPath.startsWith("http")) return mediaPath;
    return `${baseUrl}${mediaPath}`;
  };

  if (!handbooks || handbooks.length === 0) return null;

  return (
    <section
      id="visitor-info"
      className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-white">
      <div className="container px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection>
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3">
              {sectionTitle}
            </h2>
            <p className="text-base md:text-lg font-montserrat text-gray-600 max-w-3xl mx-auto">
              {sectionSubtitle}
            </p>
          </div>
        </AnimatedSection>

        {/* Cards Grid */}
        <AnimatedSection delay={0.2}>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {handbooks.map((handbook, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Image Section with Title Overlay */}
                <div className="relative h-[200px] md:h-[240px] overflow-hidden">
                  {handbook.imageUrl ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${getMediaUrl(handbook.imageUrl)}')`,
                      }}>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-primary">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                  )}

                  {/* Title on Image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl md:text-3xl font-anton text-white">
                      {handbook.heading}
                    </h3>
                    <p className="text-sm md:text-base font-montserrat text-white/90 mt-1">
                      {handbook.subHeading}
                    </p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 bg-white">
                  {/* Description or Points */}
                  {handbook.points && handbook.points.length > 0 ? (
                    <div className="mb-6">
                      {handbook.points.map((point, idx) => (
                        <p
                          key={idx}
                          className="text-sm md:text-base text-gray-600 font-montserrat mb-2">
                          {point}
                        </p>
                      ))}
                    </div>
                  ) : handbook.description ? (
                    <p className="text-sm md:text-base text-gray-600 font-montserrat mb-6">
                      {handbook.description}
                    </p>
                  ) : null}

                  {/* Download Button */}
                  {handbook.handBookUrl ? (
                    <Link
                      href={getMediaUrl(handbook.handBookUrl)}
                      target="_blank"
                      download
                      className="inline-flex items-center text-black gap-2 text-sm md:text-base font-montserrat font-semibold hover:text-primary transition-colors">
                      <Download className="w-4 h-4" />
                      {handbook.buttonText || "Download Handbook"}
                    </Link>
                  ) : handbook.buttonLink ? (
                    <Link
                      href={handbook.buttonLink}
                      className="inline-flex items-center text-black gap-2 text-sm md:text-base font-montserrat font-semibold  hover:text-primary transition-colors">
                      <Download className="w-4 h-4" />
                      {handbook.buttonText || "Download"}
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}