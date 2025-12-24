"use client";

import React from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface ScheduleDay {
  image: string;
  date: string;
  time: string;
  title: string;
}

interface EventScheduleProps {
  schedule: ScheduleDay[];
}

export default function EventSchedule({ schedule }: EventScheduleProps) {
  return (
    <div className="container-fluid px-4 md:px-6 lg:px-8 pb-12 md:pb-16 lg:pb-28 bg-white">
      <AnimatedSection>
        <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6 md:gap-6 items-stretch">
          {schedule.map((day, index) => (
            <div
              key={index}
              className={`lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-end min-h-[400px] ${
                index === 1 ? "md:min-h-[550px]" : "md:min-h-[450px]"
              } bg-cover bg-center`}
              style={{
                backgroundImage: `url('${day.image}')`,
              }}>
              {/* Gradient overlay: bottom black → top transparent */}
              <div
                className="absolute inset-0 z-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
                }}
              />

              {/* Content at bottom */}
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  {day.date} - {day.time}
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-3xl text-white uppercase mt-2">
                  {day.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}