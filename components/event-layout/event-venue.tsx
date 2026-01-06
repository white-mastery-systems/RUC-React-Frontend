"use client";

import React from "react";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection/page";

interface EventVenueProps {
  venueName?: string;
  address?: string;
  email?: string;
  phone?: string;
  mapEmbedUrl?: string;
  sectionTitle?: string;
}

// Default static data for demo
const DEFAULT_VENUE = {
  venueName: "Grand Sports Arena",
  address: "123 Championship Boulevard<br/>Sports District<br/>Los Angeles, CA 90001",
  email: "info@grandsportsarena.com",
  phone: "+1 (555) 123-4567",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.1911131341814!2d-118.24368708478394!3d34.05223908060634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
};

export default function EventVenue({
  venueName = DEFAULT_VENUE.venueName,
  address = DEFAULT_VENUE.address,
  email = DEFAULT_VENUE.email,
  phone = DEFAULT_VENUE.phone,
  mapEmbedUrl = DEFAULT_VENUE.mapEmbedUrl,
  sectionTitle = "Event Venue"
}: EventVenueProps) {
  return (
    <section className="relative w-full py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container px-4 md:px-6 lg:px-8">
        {/* Section Title */}
        <AnimatedSection>
          <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-8 md:mb-12">
            {sectionTitle}
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-7xl mx-auto">
            {/* Map Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 md:mb-0">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>

            {/* Venue Details Card - Overlapping on Desktop */}
            <div className="relative md:absolute md:left-1/2 md:-translate-x-1/2 md:-translate-y-20 w-full md:max-w-5xl bg-white rounded-2xl shadow-2xl z-10">
              <div className="p-6 sm:p-8 md:p-10 lg:p-12">
                {/* Venue Name */}
                <h3 className="text-center font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black uppercase mb-8 md:mb-10">
                  {venueName}
                </h3>

                {/* Contact Information Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                  {/* Location */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-14 h-14 flex items-center justify-center rounded-full mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg">
                      <Building2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-bold text-black font-montserrat mb-2">
                      Venue
                    </h4>
                    <p className="text-gray-600 font-montserrat text-sm">
                      {venueName}
                    </p>
                  </div>

                  {/* Address */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-14 h-14 flex items-center justify-center rounded-full mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg">
                      <MapPin className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-bold text-black font-montserrat mb-2">
                      Location
                    </h4>
                    <p
                      className="text-gray-600 font-montserrat text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: address }}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col items-center text-center group">
                    <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-14 h-14 flex items-center justify-center rounded-full mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg">
                      <Mail className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-bold text-black font-montserrat mb-2">
                      Email
                    </h4>
                    <a
                      href={`mailto:${email}`}
                      className="text-primary hover:text-primary/80 transition font-montserrat text-sm font-medium hover:underline">
                      {email}
                    </a>
                  </div>

                  {/* Phone */}
                  {phone && (
                    <div className="flex flex-col items-center text-center group">
                      <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-14 h-14 flex items-center justify-center rounded-full mb-4 transition-transform duration-300 group-hover:scale-110 shadow-lg">
                        <Phone className="w-7 h-7" />
                      </div>
                      <h4 className="text-lg font-bold text-black font-montserrat mb-2">
                        Phone
                      </h4>
                      <a
                        href={`tel:${phone.replace(/\s/g, '')}`}
                        className="text-primary hover:text-primary/80 transition font-montserrat text-sm font-medium hover:underline">
                        {phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Add spacing for overlapping card on desktop */}
        <div className="hidden md:block h-32" />
      </div>
    </section>
  );
}