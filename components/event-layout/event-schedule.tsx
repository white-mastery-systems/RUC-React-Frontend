"use client";

import React from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface ScheduleDay {
  image: string;
  date: string;
  time: string;
  title: string;
  description?: string;
}

interface EventScheduleProps {
  schedule?: ScheduleDay[];
  sectionTitle?: string;
}

// Static default schedule data for demo
const DEFAULT_SCHEDULE: ScheduleDay[] = [
  {
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800",
    date: "January 15, 2026",
    time: "9:00 AM - 12:00 PM",
    title: "Opening Ceremony",
    description: "Welcome reception and tournament kickoff"
  },
  {
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
    date: "January 16, 2026",
    time: "8:00 AM - 6:00 PM",
    title: "Qualifiers Round",
    description: "Preliminary matches and group stages"
  },
  {
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800",
    date: "January 17, 2026",
    time: "10:00 AM - 8:00 PM",
    title: "Semi-Finals",
    description: "Best teams compete for finals spot"
  }
];

export default function EventSchedule({ 
  schedule = DEFAULT_SCHEDULE,
  sectionTitle = "Event Schedule" 
}: EventScheduleProps) {
  
  // Helper function to get full URL for media files
  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("http")) return imagePath;
    const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";
    const normalizedPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
    return `${baseUrl}${normalizedPath}`;
  };

  if (!schedule || schedule.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
      <div className="container-fluid px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-8 md:mb-12">
            {sectionTitle}
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {schedule.map((day, index) => (
              <div
                key={index}
                className={`lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-end min-h-[380px] sm:min-h-[420px] ${
                  index === 1 ? "md:min-h-[520px]" : "md:min-h-[450px]"
                } bg-cover bg-center group cursor-pointer transition-all duration-300 hover:shadow-2xl`}
                style={{
                  backgroundImage: `url('${getImageUrl(day.image)}')`,
                }}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-all duration-300 group-hover:from-black/95" />

                {/* Content at bottom */}
                <div className="relative z-10 transform transition-all duration-300 group-hover:translate-y-[-4px]">
                  <p className="text-white/90 font-montserrat font-semibold text-sm md:text-base mb-2 tracking-wide">
                    {day.date}
                  </p>
                  <p className="text-white/80 font-montserrat text-sm md:text-base mb-3">
                    {day.time}
                  </p>
                  <h3 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase leading-tight">
                    {day.title}
                  </h3>
                  {day.description && (
                    <p className="text-white/70 font-montserrat text-sm mt-2 line-clamp-2">
                      {day.description}
                    </p>
                  )}
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-white/30 rounded-tr-xl z-10" />
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Optional: View Full Schedule Button */}
        {schedule.length > 3 && (
          <AnimatedSection delay={0.4}>
            <div className="flex justify-center mt-8">
              <button className="text-primary font-montserrat font-semibold hover:underline">
                View Full Schedule →
              </button>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}