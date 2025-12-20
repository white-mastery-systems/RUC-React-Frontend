"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

// Define dropdown structure
interface DropdownItem {
  name: string;
  href: string;
}

interface NavLink {
  name: string;
  href: string;
  dropdown?: DropdownItem[];
}

const pickleballRegisterConfig = {
  logo: "/images/Black-Theme-Secondary-Logo.png",
  subLogo: "/images/RUC-logo.png",
  theme: "theme-pickleball",
  menuColor: "#e1e31b",
  links: [
    { name: "About RUC", href: "/about" },
    // { name: "News & Events", href: "/#newandevents" },
    { name: "Schedule", href: "/pickleball/pickleball-tournament-list" },
    // { 
    //   name: "Fest", 
    //   href: "#",
    //   dropdown: [
    //     { name: "Music Festival", href: "/music-festival" },
    //     { name: "Film Festival", href: "/sports-film-festival" }
    //   ]
    // },
    { name: "By The Bay 2025", href: "/pickleball/pickleball-tournament-details/68d5ab23e0b01103ed054bf0" },
    { name: "Contact", href: "/contact" },
  ],
};

const sportConfig: Record<
  string,
  {
    logo: string;
    subLogo?: string;
    theme: string;
    menuColor: string;
    links: NavLink[];
  }
> = {
  pickleball: pickleballRegisterConfig,
  "pickleball-registration": pickleballRegisterConfig,
  esports: {
    logo: "/images/Black-Theme-Secondary-Logo.png",
    subLogo: "/images/esport-logo.png",
    theme: "theme-esports",
    menuColor: "#d3208e",
    links: [
      { name: "About RUC", href: "/about" },
      { name: "Music Festival", href: "/music-festival" },
      { name: "Pickleball", href: "/pickleball" },
    ],
  },
  "sports-film-festival": {
    logo: "/images/Black-Theme-Secondary-Logo.png",
    subLogo: "/images/sff-logo.png",
    theme: "theme-default",
    menuColor: "#1754A5",
    links: [
       { name: "About RUC", href: "/about" },
       { name: "Pickleball", href: "/pickleball" },
    //    { 
    //   name: "Fest", 
    //   href: "#",
    //   dropdown: [
    //     { name: "Music Festival", href: "/music-festival" },
    //     { name: "Film Festival", href: "/sports-film-festival" }
    //   ]
    // },
    //   { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" },
      
    ],
  },
  default: {
    logo: "/images/Black-Theme-Secondary-Logo.png",
    theme: "theme-default",
    menuColor: "#1754A5",
    links: [
       { name: "About RUC", href: "/about" },
       { name: "Pickleball", href: "/pickleball" },
    //    { 
    //   name: "Fest", 
    //   href: "#",
    //   dropdown: [
    //     { name: "Music Festival", href: "/music-festival" },
    //     { name: "Film Festival", href: "/sports-film-festival" }
    //   ]
    // },
    //   { name: "News & Events", href: "/#newandevents" },
      { name: "Contact", href: "/contact" },
      
    ],
  },
};

export default function Header() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const pathRoot = pathname.split("/")[1];
  const config = sportConfig[pathRoot] || sportConfig.default;
  const { logo, subLogo, links, menuColor } = config;

  const handleMouseEnter = (linkName: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(linkName);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-[color:var(--background)]">
      <div className="container h-16 md:h-20 flex items-center justify-between px-4 md:px-6 lg:px-8">
        {/* Left: Logos */}
        <div className="flex gap-6 items-end">
          <Link href="/" className="flex items-end gap-3">
            <Image
              src={logo}
              alt="Primary Logo"
              width={100}
              height={60}
              className="md:h-12 h-8 w-auto"
            />
          </Link>

          {subLogo && (
            <Link href={`/${pathRoot}`}>
              <Image
                src={subLogo}
                alt="Secondary Logo"
                width={200}
                height={60}
                className="md:h-16 h-8 w-auto"
              />
            </Link>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center p-1 border border-border/30">
          {links.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.dropdown && handleMouseEnter(link.name)}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href={link.href}
                className={cn(
                  "px-4 xl:px-6 py-2.5 font-montserrat font-medium text-muted-foreground hover:bg-background rounded-full transition-all duration-200 flex items-center gap-1"
                )}
                style={{
                  color: pathname === link.href ? menuColor : undefined,
                }}
                onMouseEnter={(e) => {
                  if (pathname !== link.href)
                    e.currentTarget.style.color = menuColor;
                }}
                onMouseLeave={(e) => {
                  if (pathname !== link.href) e.currentTarget.style.color = "";
                }}
              >
                {link.name}
                {link.dropdown && <ChevronDown className="w-4 h-4" />}
              </Link>

              {/* Dropdown Menu */}
              {activeDropdown === link.name && link.dropdown && (
                <div className="absolute top-full left-0 mt-1 z-50">
                  <div className="bg-white backdrop-blur-sm border border-slate-700/50 shadow-2xl rounded-lg min-w-[240px] p-2">
                    <ul className="space-y-1">
                      {link.dropdown.map((item, index) => (
                        <li key={index}>
                          <Link
                            href={item.href}
                            className="flex items-center justify-between group px-4 py-3 hover:bg-slate-100 rounded-md transition-all duration-200"
                            style={{
                              color: pathname === item.href ? menuColor : "#64748b",
                            }}
                          >
                            <span className="text-sm font-medium group-hover:translate-x-1 transition-transform">
                              {item.name}
                            </span>
                            <ChevronRight 
                              className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" 
                              style={{ color: menuColor }}
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 md:gap-3">
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="outline"
                size="icon"
                className="bg-transparent w-10 h-10 md:w-12 md:h-12 border border-border text-[color:var(--primary)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 md:h-5 md:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[color:var(--background)] w-full max-w-xs p-4 md:p-6 lg:hidden"
            >
              <div className="flex flex-col gap-4 py-8">
                {links.map((link) => (
                  <div key={link.name}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        className="flex-1 px-4 py-2.5 text-sm md:text-base font-montserrat font-medium text-muted-foreground hover:bg-background rounded-full transition-all duration-200"
                        style={{
                          color: pathname === link.href ? menuColor : undefined,
                        }}
                      >
                        {link.name}
                      </Link>
                      {link.dropdown && (
                        <button
                          className="px-2 py-2 hover:opacity-70 transition-opacity"
                          onClick={() =>
                            setActiveMobileDropdown(
                              activeMobileDropdown === link.name ? null : link.name
                            )
                          }
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform",
                              activeMobileDropdown === link.name && "rotate-180"
                            )}
                            style={{ color: menuColor }}
                          />
                        </button>
                      )}
                    </div>

                    {/* Mobile Dropdown */}
                    {activeMobileDropdown === link.name && link.dropdown && (
                      <div className="pl-6 mt-2 space-y-1">
                        {link.dropdown.map((item, index) => (
                          <Link
                            key={index}
                            href={item.href}
                            className="block py-2 text-sm text-muted-foreground hover:opacity-70 transition-opacity"
                            style={{
                              color: pathname === item.href ? menuColor : undefined,
                            }}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Separator className="bg-white/20" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}