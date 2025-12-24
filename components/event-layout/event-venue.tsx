"use client";

import React from "react";
import { Building2, Mail } from "lucide-react";

interface EventVenueProps {
  venueName: string;
  address: string;
  email: string;
  mapEmbedUrl: string;
}

export default function EventVenue({
  venueName,
  address,
  email,
  mapEmbedUrl,
}: EventVenueProps) {
  return (
    <div className="relative w-full bg-white pt-12 md:pt-16 lg:pt-28 bg-primary">
      <div className="container rounded-xl">
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="400"
          style={{ borderRadius: "10px" }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-6xl bg-white rounded-2xl shadow-xl">
        <div className="rounded-2xl p-10">
          <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
            {venueName}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-black font-montserrat">
                Location
              </h3>
              <p
                className="text-gray-600 mt-2 font-montserrat"
                dangerouslySetInnerHTML={{ __html: address }}
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-black font-montserrat">
                Email Us
              </h3>
              <a
                href={`mailto:${email}`}
                className="text-gray-600 mt-2 hover:text-primary transition font-montserrat">
                {email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}