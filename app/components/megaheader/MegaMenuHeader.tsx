"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Globe, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface MegaMenuData {
  [key: string]: {
    columns: {
      title?: string;
      items: { name: string; url: string }[];
    }[];
  };
}

// Sport interface from API
interface Sport {
  _id: string;
  name: string;
  slug: string;
  hasPage?: boolean;
  isActive?: boolean;
}

// Sports that have pages (manually maintained list)
// Update this list when you create new sport pages
const SPORTS_WITH_PAGES = [
  { name: "Pickleball", slug: "pickleball" },
  { name: "Esports", slug: "esports" },
  // Add more sports here as you create their pages:
  // { name: "Football", slug: "football" },
  // { name: "Tennis", slug: "tennis" },
];

const megaMenuData: MegaMenuData = {
  "Fest": {
    columns: [
      {
        // title: "Film Festivals",
        items: [
  { name: "Music Festival", url: "/music-festival" },
    { name: "Film Festival", url: "/sports-film-festival" },
        ],
      },
    ],
  },
  // Sports: {
  //   columns: [
  //     {
  //       title: "Indoor Sports",
  //       items: [
  //         { name: "Pickleball", url: "/pickleball" },
  //         { name: "Futsal", url: "#" },
  //         { name: "Table Tennis", url: "#" },
  //         { name: "Boxing", url: "#" },
  //         { name: "Basketball", url: "#" },
  //         { name: "Esports", url: "/esports" },
  //       ],
  //     },
  //     {
  //       title: "Outdoor Sports",
  //       items: [
  //         { name: "Football", url: "#" },
  //         { name: "Padel", url: "#" },
  //         { name: "Tennis", url: "#" },
  //         { name: "Sailing", url: "#" },
  //         { name: "Motor Racing", url: "#" },
  //         { name: "Cycle Racing", url: "#" },
  //         { name: "Triathlon", url: "#" },
  //       ],
  //     },
  //     {
  //       title: "Both (Indoor & Outdoor)",
  //       items: [
  //         { name: "Track Athletics", url: "#" },
  //         { name: "Field Athletics", url: "#" },
  //       ],
  //     },
  //   ],
  // },
};

const sportsDropdowns = {
  Athletics: [
    { name: "Field Athletics", url: "#" },
    { name: "Track Athletics", url: "#" },
    { name: "Triathlon", url: "#" },
  ],
  Racing: [
    { name: "Motor Racing", url: "#" },
    { name: "Cycle Racing", url: "#" },
  ],
};

// Main navigation items with their URLs
const mainNavItems = [
  { name: "Home", url: "/" },
  { name: "Pickleball", url: "/pickleball" },
  // { name: "Sports", url: "#" },
  { name: "About", url: "/about" },
  { name: "Sports", url: "#", hasDropdown: true }, // NEW SPORTS MENU
  // { name: "Sports Fest", url: "#" },
  // { name: "Fest", url: "/music-festival" },
  // { name: "News & Events", url: "/#newandevents" },
  { name: "Contact", url: "/contact" },
];

// Sports navigation items with their URLs
const sportsNavItems = [
  { name: "Pickleball", url: "/pickleball" },
  { name: "Esports", url: "/esports" },
  { name: "Football", url: "#" },
  { name: "Futsal", url: "#" },
  { name: "Padel", url: "#" },
  { name: "Tennis", url: "#" },
  { name: "Table Tennis", url: "#" },
  { name: "Sailing", url: "#" },
  { name: "Boxing", url: "#" },
  { name: "Athletics", url: "#" },
  { name: "Basketball", url: "#" },
  { name: "Racing", url: "#" },
];

export function MegaMenuHeader() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSportsDropdown, setActiveSportsDropdown] = useState<
    string | null
  >(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(
    null
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [sportsFromAPI, setSportsFromAPI] = useState<Array<{ _id: string; name: string; slug: string }>>([]);
  const [isLoadingSports, setIsLoadingSports] = useState(false);
  
  const timeoutRef = useRef<NodeJS.Timeout>();
  const pathname = usePathname();

  // Fetch sports from API and filter only those with pages
  useEffect(() => {
    const fetchSports = async () => {
      try {
        setIsLoadingSports(true);
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
        const response = await fetch(
          `${API_BASE_URL}/web/sport/list?search=&galleryType=all&skip=0&limit=100`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
            cache: 'no-store',
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch sports');
        }

        const data = await response.json();
        console.log('Sports API Response:', data);

        // Filter to show only sports that have pages
        // Match API sports with SPORTS_WITH_PAGES list
        const sportsWithPages = data.data?.list
          ?.filter((sport: any) => sport.isActive)
          .map((sport: any) => {
            // Find matching sport in SPORTS_WITH_PAGES
            const sportWithPage = SPORTS_WITH_PAGES.find(
              (s) => s.name.toLowerCase() === sport.name.toLowerCase()
            );
            
            if (sportWithPage) {
              return {
                _id: sport._id,
                name: sport.name,
                slug: sportWithPage.slug,
              };
            }
            return null;
          })
          .filter(Boolean) || [];

        setSportsFromAPI(sportsWithPages);
        console.log('Sports with pages:', sportsWithPages);
      } catch (error) {
        console.error('Error fetching sports:', error);
        setSportsFromAPI([]);
      } finally {
        setIsLoadingSports(false);
      }
    };

    fetchSports();
  }, []);

  const handleMouseEnter = (item: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(item);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleSportsMouseEnter = (item: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveSportsDropdown(item);
  };

  const handleSportsMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveSportsDropdown(null);
    }, 150);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <header
      className={cn(
        "z-50 bg-black text-white transition-all duration-300",
        isScrolled ? "fixed shadow-lg w-full" : "relative"
      )}>
      <div
        className={cn(
          "absolute left-5 z-10 flex items-center justify-center transition-all duration-300 md:top-2 top-4 h-26 "
          // isScrolled ? "top-2 h-26" : "top-2 h-26",
        )}>
        <Link href="/" className="flex items-end gap-3">
          <Image
            src="/images/Black-Theme-Secondary-Logo.png"
            alt="Primary Logo"
            width={150}
            height={60}
            className="md:h-16 h-8 w-auto"
          />
        </Link>
      </div>

      <div className="flex items-center justify-center h-16 shadow">
        <div className="w-60"></div>

        {/* Desktop Navigation - Left Aligned */}
        <nav className="hidden lg:flex items-center justify-center space-x-8 flex-1">
          {mainNavItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => handleMouseEnter(item.name)}
              onMouseLeave={handleMouseLeave}>
              <Link href={item.url}>
                <button
                  className={cn(
                    "flex items-center space-x-1 py-2 transition-colors",
                    pathname === item.url
                      ? "text-primary font-semibold" // Active style
                      : "hover:font-bold"
                  )}>
                  <span>{item.name}</span>
                  {(megaMenuData[item.name] || (item.name === "Sports" && sportsFromAPI.length > 0)) && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </Link>

              {/* Regular Mega Menu Dropdown */}
              {activeDropdown === item.name && megaMenuData[item.name] && (
                <div className="absolute top-full left-0 mt-0 z-50">
                  <div 
                    className={cn(
                      "grid gap-8 p-3 bg-white backdrop-blur-sm border border-slate-700/50 shadow-2xl rounded-lg",
                      megaMenuData[item.name].columns.length === 1 && "grid-cols-1 w-auto min-w-[280px]",
                      megaMenuData[item.name].columns.length === 2 && "grid-cols-2 w-auto min-w-[500px]",
                      megaMenuData[item.name].columns.length >= 3 && "grid-cols-3 w-full min-w-[700px]"
                    )}
                  >
                    {megaMenuData[item.name].columns.map((column, index) => (
                      <div key={index} className="space-y-1">
                        {column.title && (
                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-3">
                            {column.title}
                          </h3>
                        )}
                        <ul className="space-y-1">
                          {column.items.map((subItem, subIndex) => (
                            <li key={subIndex}>
                              <Link
                                href={subItem.url}
                                className="flex items-center justify-between group px-4 py-3 text-primary hover:bg-primary/20 font-semibold rounded-md transition-all duration-200">
                                <span className="text-sm group-hover:text-primary transition-colors">
                                  {subItem.name}
                                </span>
                                <ChevronRight className="w-4 h-4 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 text-primary" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sports Dropdown from API */}
              {activeDropdown === "Sports" && item.name === "Sports" && sportsFromAPI.length > 0 && (
                <div className="absolute top-full left-0 mt-0 z-50">
                  <div className="grid gap-8 p-3 bg-white backdrop-blur-sm border border-slate-700/50 shadow-2xl rounded-lg grid-cols-1 w-auto min-w-[280px]">
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-3">
                        All Sports
                      </h3>
                      <ul className="space-y-1 max-h-[400px] overflow-y-auto">
                        {isLoadingSports ? (
                          <li className="px-4 py-3 text-sm text-gray-500">
                            Loading sports...
                          </li>
                        ) : sportsFromAPI.length === 0 ? (
                          <li className="px-4 py-3 text-sm text-gray-500">
                            No sports available
                          </li>
                        ) : (
                          sportsFromAPI.map((sport) => (
                            <li key={sport._id}>
                              <Link
                                href={`/sports/${sport._id}`}
                                className="flex items-center justify-between group px-4 py-3 text-primary hover:bg-primary/20 font-semibold rounded-md transition-all duration-200">
                                <span className="text-sm group-hover:text-primary transition-colors">
                                  {sport.name}
                                </span>
                                <ChevronRight className="w-4 h-4 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 text-primary" />
                              </Link>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Side - Language Selector and Join Button */}
        <div className="flex items-center">
          {/* <div className="hidden lg:flex items-center mr-4">
            <button className="flex items-center space-x-1 hover:text-blue-300 transition-colors">
              <Globe className="w-4 h-4" />
              <span>EN</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div> */}

          <div className="relative hidden md:block">
            {/* <div className="bg-primary text-white flex items-center justify-center px-4 lg:px-8 h-16 clip-corner ">
              <Link href="/join">
                <Button className="bg-primary  hover:bg-primary text-white border-0 shadow-none font-semibold text-sm lg:text-base p-0">
                  Join RUC / Login
                </Button>
              </Link>
            </div> */}
            <style jsx>{`
              .clip-corner {
                clip-path: polygon(20px 0%, 100% 0%, 100% 100%, 0% 100%);
              }
            `}</style>
          </div>
        </div>

        <button
          className="lg:hidden absolute right-5 z-20"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* <div
        className={cn(
          "w-full bg-gradient-to-r from-primary to-[#101131] text-primary-foreground transition-all duration-300 ",
          isScrolled ? "h-0 opacity-0" : "h-12 opacity-100",
          "hidden lg:block",
        )}
      >
        <nav className="flex items-center h-full w-full">
          <div className="w-60"></div> 
          <div className="flex items-center space-x-6 flex-1">
            {sportsNavItems.map((sport) => (
             <div
  key={sport.name}
  className="relative" 
  onMouseEnter={() => handleSportsMouseEnter(sport.name)}
  onMouseLeave={handleSportsMouseLeave}
>
  <Link href={sport.url}>
    <button className="flex items-center space-x-1 hover:text-blue-300 transition-colors py-2 text-sm">
      <span>{sport.name}</span>
      {sportsDropdowns[sport.name as keyof typeof sportsDropdowns] && <ChevronDown className="w-3 h-3" />}
    </button>
  </Link>


  {activeSportsDropdown === sport.name && sportsDropdowns[sport.name as keyof typeof sportsDropdowns] && (
    <div className="absolute top-full right-[50%] bg-slate-800 border border-slate-700 shadow-xl min-w-[12rem] z-50 mt-1">
      <ul className="py-2">
        {sportsDropdowns[sport.name as keyof typeof sportsDropdowns].map((subSport, index) => (
          <li key={index}>
            <Link
              href={subSport.url}
              className="block px-4 py-2 text-white hover:bg-slate-700 hover:text-blue-300 transition-colors"
            >
              {subSport.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )}
</div>

            ))}
          </div>
        </nav>
      </div> */}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-primary border-t border-slate-700 h-[100vh]">
          <div className="container mx-auto px-4 py-4">
            {/* Main Navigation */}
            <div className="space-y-2 mb-6">
              {mainNavItems.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between w-full">
                    <Link href={item.url} className="flex-1">
                      <button
                        className={cn(
                          "text-left p-2 w-full transition-colors rounded-lg",
                          pathname === item.url
                            ? "text-primary bg-white font-semibold"
                            : "hover:text-blue-300"
                        )}>
                        <span>{item.name}</span>
                      </button>
                    </Link>
                    {(megaMenuData[item.name] || (item.name === "Sports" && sportsFromAPI.length > 0)) && (
                      <button
                        className="px-2 py-2 hover:text-blue-300 transition-colors"
                        onClick={() =>
                          setActiveMobileSection(
                            activeMobileSection === item.name ? null : item.name
                          )
                        }>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform",
                            activeMobileSection === item.name && "rotate-180"
                          )}
                        />
                      </button>
                    )}
                  </div>

                  {/* Mobile Mega Menu */}
                  {activeMobileSection === item.name &&
                    megaMenuData[item.name] && (
                      <div className="pl-4 mt-2 space-y-4">
                        {megaMenuData[item.name].columns.map(
                          (column, index) => (
                            <div key={index}>
                              {column.title && (
                                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                                  {column.title}
                                </h4>
                              )}
                              <ul className="space-y-1">
                                {column.items.map((subItem, subIndex) => (
                                  <li key={subIndex}>
                                    <Link
                                      href={subItem.url}
                                      className="block py-1 text-sm hover:text-blue-300 transition-colors">
                                      {subItem.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        )}
                      </div>
                    )}

                  {/* Mobile Sports Dropdown from API */}
                  {activeMobileSection === "Sports" && item.name === "Sports" && sportsFromAPI.length > 0 && (
                    <div className="pl-4 mt-2 space-y-2">
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        All Sports
                      </h4>
                      <ul className="space-y-1 max-h-[300px] overflow-y-auto">
                        {isLoadingSports ? (
                          <li className="py-1 text-sm text-gray-400">
                            Loading sports...
                          </li>
                        ) : sportsFromAPI.length === 0 ? (
                          <li className="py-1 text-sm text-gray-400">
                            No sports available
                          </li>
                        ) : (
                          sportsFromAPI.map((sport) => (
                            <li key={sport._id}>
                              <Link
                                href={`/sports/${sport._id}`}
                                className="block py-1 text-sm hover:text-blue-300 transition-colors">
                                {sport.name}
                              </Link>
                            </li>
                          ))
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Actions */}
            {/* <div className="border-t border-slate-700 pt-4 space-y-3">
              <button className="flex items-center space-x-2 w-full text-left py-2 hover:text-blue-300 transition-colors">
                <Globe className="w-4 h-4" />
                <span>Language (EN)</span>
              </button>
            </div> */}
            {/* 
             <div className="relative mt-5">
              <Link href="/join">
                <Button className="bg-primary hover:bg-primary w-full text-white font-montserrat font-bold px-6 md:px-8 py-2 md:py-3 text-base transition-all duration-200">
                  Join RUC / Login
                </Button>
              </Link>
          </div> */}
          </div>
        </div>
      )}
    </header>
  );
}