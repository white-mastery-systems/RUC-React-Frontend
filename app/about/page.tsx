"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Footer from "../footer/page";
import React, { useEffect, useState, useRef } from "react";
import AnimatedSection from "../components/AnimatedSection/page";
import { MegaMenuHeader } from "../components/megaheader/MegaMenuHeader";
import {
  Award,
  Building2,
  Handshake,
  Lightbulb,
  Mail,
  MapPin,
  Play,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import FAQSection from "../components/faq/page";

const features = [
  {
    icon: <Trophy className="w-10 h-10 text-primary" />,
    title: "CERTIFIED GOLF COURSE",
    desc: "A certified golf course is one that has been assessed and recognized by a governing body or organization.",
  },
  {
    icon: <MapPin className="w-10 h-10 text-primary" />,
    title: "EXCLUSIVE MEMBERSHIP",
    desc: "Exclusive membership Golf Club is a membership that is limited to a select group of individuals or organizations.",
  },
  {
    icon: <Award className="w-10 h-10 text-primary" />,
    title: "CONTEST AWARDS WINNER",
    desc: "Golf competition winners are our Coaches who have won a golf-related competition or tournament.",
  },
];

const team = [
  {
    name: "HOWARD COOK",
    image: "/images/athletes/1.jpeg", // place in /public/team
    socials: {
      fb: "#",
      in: "#",
      tw: "#",
    },
  },
  {
    name: "ANABELLE LOPEZ",
    image: "/images/athletes/2.jpeg",
    socials: {
      fb: "#",
      in: "#",
      tw: "#",
    },
  },
  {
    name: "MISTY PETERSON",
    image: "/images/athletes/3.jpeg",
    socials: {
      fb: "#",
      in: "#",
      tw: "#",
    },
  },
  {
    name: "LARRY KLARK",
    image: "/images/athletes/4.jpeg",
    socials: {
      fb: "#",
      in: "#",
      tw: "#",
    },
  },
];
export default function AboutPag() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      {/* <Header /> */}
      <MegaMenuHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `url("/images/sports-equipment-collection.jpg")`,
          }}>
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="tracking-wider flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
              <span className="text-white">About</span>
              <span className="outline-text">RUC</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 py-5">
              A stage where sport is elevated, culture celebrated, and
              communities connected. That’s the essence of the Rise Up
              Championship.
            </p>
          </div>
        </section>

        {/* Welcom Section */}
        <section
          id="tournaments"
          className="w-full py-12 md:py-16 lg:py-20 xl:py-20 bg-white">
          <AnimatedSection>
            <div className="space-y-4 md:space-y-6">
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                RISE UP CHAMPIONSHIP FOUNDATION
              </h2>

              <div className="max-w-4xl mx-auto px-5">
                <p className="text-center text-sm md:text-base lg:text-lg font-montserrat text-black mb-8">
                  The Rise Up Championship (RUC) Foundation is a
                  first-of-its-kind sports foundation with proprietary event IPs
                  that fuse competitive sport with culture, entertainment, and
                  lifestyle. Our mission is to create a high-impact platform
                  that promotes both emerging and professional sports, discovers
                  and nurtures athletic talent, and builds an ecosystem that
                  celebrates sport as a way of life. RUC unites sports, content,
                  education, media, and fashion into a comprehensive,
                  youth-driven brand.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* Welcome -video section */}
        <section className="bg-white pb-16">
          <div className="md:container px-4 grid lg:grid-cols-2 md:gap-12 gap-4 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-center md:text-left font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase text-black">
                  QUALITY PLAY,
                  <br /> LIMITLESS POSSIBILITIES
                </h2>
                <p className="text-sm md:text-base lg:text-lg font-montserrat text-black mb-8">
                  At Rise Up Championship (RUC), we’re not just building
                  tournaments, we’re creating a stage where athletes rise, fans
                  connect and culture thrives. Every rally is an opportunity,
                  every match a celebration and every moment a step towards
                  shaping the future of sport.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <div className="text-4xl lg:text-5xl font-bold text-primary">
                    <Lightbulb className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-gray-500 font-medium">
                    Innovation in Sport
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl lg:text-5xl font-bold text-primary">
                    {/* <Users className="w-12 h-12 text-primary" /> */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-star-icon lucide-user-star"><path d="M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"/>
                    <path d="M8 15H7a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/></svg>
                  </div>
                  <p className="text-gray-500 font-medium">
                    Athlete Empowerment
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl lg:text-5xl font-bold text-primary">
                    <Sparkles className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-gray-500 font-medium">
                    Unforgettable Experiences
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl lg:text-5xl font-bold text-primary">
                    <Handshake className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-gray-500 font-medium">
                    Community Connection
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image with Play Button */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-xl shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1733141731875-8e33d5f2bd36?q=80&w=1170&auto=format&fit=crop" // replace with your image path in public/
                  alt="Golf Course"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />

                {/* Play Button */}
                {/* <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setIsOpen(true)}
                    className="group bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-lg hover:bg-white transition-all duration-300 hover:scale-110">
                    <Play
                      className="w-8 h-8 text-primary ml-1 group-hover:text-primary"
                    />
                  </button>
                </div> */}
              </div>
            </div>
          </div>

          {/* Video Modal */}
          {isOpen && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
              <div className="relative w-full max-w-3xl mx-4">
                <button
                  className="absolute -top-10 right-0 text-white text-2xl"
                  onClick={() => setIsOpen(false)}>
                  ✕
                </button>
                <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-xl">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/ysz5S6PUM-U" // replace with your video
                    title="Video"
                    allow="autoplay; encrypted-media"
                    allowFullScreen></iframe>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Full width image  text */}
<section
  className="relative md:h-[80vh] h-[80vh] bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1580763850690-44fd66eb2863?q=80&w=1170&auto=format&fit=crop')",
  }}
>
  <div className="absolute inset-0 bg-black/30" />

  <div className="relative z-10 md:h-[80vh] h-[80vh] flex items-center justify-center p-4">
    <div className="grid md:grid-cols-2 md:gap-8 gap-4 max-w-5xl w-full">
      {/* Vision Box */}
      <div className="bg-white/95 rounded-xl shadow-xl p-8 text-center">
        <h2 className="font-anton text-2xl lg:text-3xl xl:text-4xl uppercase mb-4 text-black">
          Vision
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Our vision is to bring together stakeholders who value innovation and
          inclusion, and are committed in delivering world-class experience
          through flawless execution.
        </p>
      </div>

      {/* Mission Box */}
      <div className="bg-white/95 rounded-xl shadow-xl p-8 text-center">
        <h2 className="font-anton text-2xl lg:text-3xl xl:text-4xl uppercase mb-4 text-black">
          Mission
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          To build a bold and culturally relevant event IPs and programs that
          integrate sports, entertainment and networking, to empower athletes,
          capture diverse audiences and connect vibrant communities.
        </p>
      </div>
    </div>
  </div>
</section>


        {/* 3 card text */}
        {/* <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center px-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {feature.icon}
                <h3 className="mt-4 text-lg font-extrabold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed max-w-xs">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section> */}

        {/* team Section */}
        {/* <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
              MEET OUR PROFESSIONALS
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="relative">
                  <div className="h-80 w-full relative">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover rounded-xl"
                    />
                  </div>

                  <div className="bg-white shadow-md py-4 px-3 text-center -mt-6 mx-4 relative z-10 rounded-lg">
                    <h3 className="text-sm font-extrabold text-gray-900">
                      {member.name}
                    </h3>
                    <div className="flex justify-center space-x-4 text-xs mt-2">
                      <Link
                        href={member.socials.fb}
                        className="text-primary font-bold">
                        FB
                      </Link>
                      <Link
                        href={member.socials.in}
                        className="text-primary font-bold">
                        IN
                      </Link>
                      <Link
                        href={member.socials.tw}
                        className="text-primary font-bold">
                        TW
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* FAQ Section */}
        <FAQSection />

        {/* Contact us section */}
        <section className="w-full py-10  bg-white">
          <AnimatedSection>
            <div className="relative w-full bg-white">
              {/* Full Width Map (Black Theme) */}
              <div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d817.122374039445!2d80.2437663154856!3d13.04133910191233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52664e07c2c609%3A0x2406be8ea964acb8!2s14%2C%20Raman%20St%2C%20near%20ICICI%20Bank%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017!5e0!3m2!1sen!2sin!4v1755528968390!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
              {/* Contact Box */}
              <div className="px-4">
                <div className="p-8 border border-gray-200  relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-4xl bg-gray-100 rounded-xl shadow-xl">
                  <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
                    RUC Sports and Life Foundation
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
                    {/* Address */}
                    <div className="flex flex-col items-center">
                      <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-2">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-black font-montserrat">
                        Location
                      </h3>
                      <p className="text-gray-600 mt-2 font-montserrat">
                        New No. 29 (Old No. 14), Raman Street, <br /> T. Nagar,
                        Chennai - 600017, <br /> Tamil Nadu, India
                      </p>
                    </div>
                    {/* Email */}
                    <div className="flex flex-col items-center">
                      <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-2">
                        <Mail className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-black font-montserrat">
                        Email Us
                      </h3>
                      <a
                        href="mailto:info@riseupchampionship.com"
                        className="text-gray-600 mt-2 hover:text-primary transition font-montserrat">
                        info@riseupchampionship.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>
      </main>
      <Footer />
    </div>
  );
}
