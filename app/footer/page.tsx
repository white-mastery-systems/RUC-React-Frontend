"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

const pickleballRegisterConfig ={
  logo1: "/images/Black-Theme-Secondary-Logo.png",
  logo2: "/images/RUC-logo.png",
  footerLinks: [
      { name: "About RUC", href: "/about" },
      { name: "Pickleball", href: "/pickleball" },
      // { name: "Music Festival", href: "/music-festival" },
      // { name: "Film Festival", href: "/sports-film-festival" },
      // { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" }
  ],
  socialLinks: [
    { Icon: Youtube, href: "https://www.youtube.com/@RiseUpChampionship", label: "YouTube" },
    { Icon: Instagram, href: "https://www.instagram.com/riseupchampionship/", label: "Instagram" },
    { Icon: Linkedin, href: "https://www.linkedin.com/company/riseupchampionship", label: "LinkedIn" },
    { Icon: () => <span className="text-lg">𝕏</span>, href: "https://x.com/RUCfdn", label: "X" },
    { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61577857359808", label: "Facebook" },
  ],
  style: {
    backgroundColor: "#1d1c0f", // Oxford Blue
  },
}

// CONFIG MAP
const footerConfig: Record<
  string,
  {
    logo1: string;
    logo2?: string;
    footerLinks: { name: string; href: string }[];
    socialLinks: { Icon: any; href: string; label: string }[];
    style?: React.CSSProperties;
    className?: string;
  }
> = {
  default: {
    logo1: "/images/Black-Theme-Secondary-Logo.png",
    footerLinks: [
      { name: "About RUC", href: "/about" },
      { name: "Pickleball", href: "/pickleball" },
      // { name: "Music Festival", href: "/music-festival" },
      // { name: "Film Festival", href: "/sports-film-festival" },
      // { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" }
    ],
    socialLinks: [
      { Icon: Youtube, href: "https://www.youtube.com/@RiseUpChampionship", label: "YouTube" },
      { Icon: Instagram, href: "https://www.instagram.com/riseupchampionship/", label: "Instagram" },
      { Icon: Linkedin, href: "https://www.linkedin.com/company/riseupchampionship", label: "LinkedIn" },
      { Icon: () => <span className="text-lg">𝕏</span>, href: "https://x.com/RUCfdn", label: "X" },
      { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61577857359808", label: "Facebook" },
    ],
    style: {
      background: 'radial-gradient(ellipse at center, #1E4399 0%, #101131 100%)',
    },
  },
  pickleball: pickleballRegisterConfig,
  "pickleball-registration": pickleballRegisterConfig,
  // thankyou: pickleballRegisterConfig,
    "esports": {
    logo1: "/images/Black-Theme-Secondary-Logo.png",
    logo2: "/images/esport-logo.png",
    footerLinks: [
      { name: "About RUC", href: "/about" },
      { name: "Pickleball", href: "/pickleball" },
      // { name: "Music Festival", href: "/music-festival" },
      // { name: "Film Festival", href: "/sports-film-festival" },
      // { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" }
    ],
    socialLinks: [
      { Icon: Youtube, href: "https://www.youtube.com/@RiseUpChampionship", label: "YouTube" },
      { Icon: Instagram, href: "https://www.instagram.com/riseupchampionship/", label: "Instagram" },
      { Icon: Linkedin, href: "https://www.linkedin.com/company/riseupchampionship", label: "LinkedIn" },
      { Icon: () => <span className="text-lg">𝕏</span>, href: "https://x.com/RUCfdn", label: "X" },
      { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61577857359808", label: "Facebook" },
    ],
        style: {
      backgroundColor: "#0b133b", // Oxford Blue
    },
  },
    "sports-film-festival": {
    logo1: "/images/Black-Theme-Secondary-Logo.png",
    logo2: "/images/sff-logo.png",
    footerLinks: [
      { name: "About RUC", href: "/about" },
      { name: "Pickleball", href: "/pickleball" },
      // { name: "Music Festival", href: "/music-festival" },
      // { name: "Film Festival", href: "/sports-film-festival" },
      // { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" }
    ],
    socialLinks: [
      { Icon: Youtube, href: "https://www.youtube.com/@RiseUpChampionship", label: "YouTube" },
      { Icon: Instagram, href: "https://www.instagram.com/riseupchampionship/", label: "Instagram" },
      { Icon: Linkedin, href: "https://www.linkedin.com/company/riseupchampionship", label: "LinkedIn" },
      { Icon: () => <span className="text-lg">𝕏</span>, href: "https://x.com/RUCfdn", label: "X" },
      { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61577857359808", label: "Facebook" },
    ],
    style: {
      background: 'radial-gradient(ellipse at center, #1E4399 0%, #101131 100%)',
    },
  },
};

export default function Footer() {
  const pathname = usePathname();

  const matchedKey = Object.keys(footerConfig).find(
    (key) => key !== "default" && pathname.replace(/^\/+/, "").startsWith(key)
  );
  
  const currentConfig = footerConfig[matchedKey || "default"];
  

  return (
    <footer className={`${currentConfig.className || ""} text-foreground`} style={currentConfig.style}>
      <div className="container px-4 md:px-6 lg:px-8 py-8 md:py-16">
        {/* Mobile Layout */}
        <div className="block lg:hidden">
          <div className="flex justify-center items-center gap-8 mb-6 pb-6 border-b border-white/30">
            <Link href="/" className="flex items-center">
              <Image
                src={currentConfig.logo1}
                alt="Primary Logo"
                width={100}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
            {currentConfig.logo2 && (
              <Link href="/" className="flex items-center">
                <Image
                  src={currentConfig.logo2}
                  alt="Secondary Logo"
                  width={500}
                  height={800}
                  className="h-16 w-auto"
                />
              </Link>
            )}
          </div>

          <div className="flex justify-center items-center gap-4">
            {currentConfig.socialLinks.map(({ Icon, href, label }, idx) => (
              <Link
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="bg-white/20 hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex lg:flex-row justify-between items-center gap-8 lg:gap-16">
          <div className="flex gap-4">
            <Link href="/" className="flex items-end gap-5">
              <Image
                src={currentConfig.logo1}
                alt="Primary Logo"
                width={100}
                height={60}
                className="h-12 w-auto"
              />
            </Link>
            {currentConfig.logo2 && (
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src={currentConfig.logo2}
                  alt="Secondary Logo"
                  width={200}
                  height={60}
                  className="h-20 w-auto"
                />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            {currentConfig.socialLinks.map(({ Icon, href, label }, idx) => (
              <Link
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="bg-white/20 hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex-grow container">
        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-4 lg:gap-6 md:mb-0 mb-5">
          {currentConfig.footerLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-white/80 hover:text-white transition-colors font-medium text-sm tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Copyright */}
      <div className="container px-4 md:px-6 lg:px-8 py-4 md:border-none border border-top">
        <div className="flex flex-col md:flex-row items-center md:gap-2">
          <p className="text-sm text-white/70 text-center md:text-left">
            © Copyright 2025 Rise Up Championship Foundation.
          </p>
          <p className="text-sm text-white/70 text-center md:text-left">
            All rights reserved.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-content">
          {Array.from({ length: 3 }).map((_, i) => (
            <span
              key={i}
              className="marquee-text"
              style={{
                background: "linear-gradient(90deg, #cfd0d0 0%, #ffffff 50%, #cfd0d0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Rise Up Championship
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
