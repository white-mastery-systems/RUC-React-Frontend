"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import { useEffect, useState, useRef } from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { axiosInstance } from "@/utils/axiosInstance"; // adjust path if needed

interface GalleryItem {
  _id: string;
  title: string;
  description?: string;
  galleryType: "events" | "sports" | string;
  coverImage?: string;
  subTitle?: string;
  date?: string;
  url?: string;
  location?: string;
}

// SIMPLE date formatter → dd-mm-yyyy
const formatDate = (d?: string) =>
  d
    ? new Intl.DateTimeFormat("en-GB").format(new Date(d)).replace(/\//g, "-")
    : "";

export default function GalleryPage() {
  const [selectedType, setSelectedType] = useState<"all" | "events" | "sports">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debounceRef = useRef<number | undefined>(undefined);

  // Fetch list API
  const fetchGallery = async (search = "", galleryType = "all") => {
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.get("/web/gallery/list", {
        params: {
          search,
          galleryType,
          skip: 0,
          limit: 50,
        },
      });

      console.log("Gallery API Response:", response.data);

      if (response.data?.status && Array.isArray(response.data?.data?.list)) {
        const items: GalleryItem[] = response.data.data.list.map((it: any) => ({
          _id: it._id,
          title: it.title,
          description: it.description,
          galleryType: it.galleryType,
          coverImage: it.coverImage,
          subTitle: it.subTitle,
          date: it.date,
          location: it.location,
          url: `/gallery/${it._id}`,
        }));

        setGallery(items);
      } else {
        setGallery([]);
      }
    } catch (err: any) {
      console.error("Gallery API error:", err);
      setError(err.message || "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  // When search/type changes → call API (debounced)
  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);

    debounceRef.current = window.setTimeout(() => {
      fetchGallery(searchQuery, selectedType);
    }, 300);

    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [searchQuery, selectedType]);

  // Initial load
  useEffect(() => {
    fetchGallery("", "all");
  }, []);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />

      <main className="flex-1">
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="space-y-8">
                {/* Heading */}
                <div className="text-center space-y-4">
                  <h2 className="font-anton text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-black uppercase">
                    Gallery
                  </h2>
                  <p className="max-w-4xl mx-auto text-center text-gray-700 font-montserrat">
                    Explore memorable moments from our events and sports
                    activities
                  </p>
                </div>

                {/* Filters */}
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white border border-primary/20 rounded-xl shadow-lg p-6 space-y-4 md:flex md:justify-between md:items-end">
                  <div>
                    <label className="text-sm font-bold block mb-1">Type</label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value as any)}
                      className="bg-white text-black p-2 rounded-lg min-w-32">
                      <option value="all">All</option>
                      <option value="events">Events</option>
                      <option value="sports">Sports</option>
                    </select>
                  </div>

                  <div className="flex-1 max-w-md">
                    <label className="text-sm font-bold block mb-1">
                      Search Gallery
                    </label>
                    <input
                      type="text"
                      placeholder="Search by title or subtitle..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full p-2 rounded-lg bg-white text-black"
                    />
                  </div>
                </div>

                {/* Loading */}
                {loading && (
                  <div className="text-center py-12 text-gray-600">
                    Loading gallery...
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div className="text-center py-12 text-red-600">{error}</div>
                )}

                {/* Gallery Grid */}
                {!loading && !error && gallery.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                    {gallery.map((item, index) => (
                      <Link
                        href={item.url ?? "#"}
                        key={item._id}
                        className={
                          index === 0 ? "md:col-span-2 md:row-span-2" : ""
                        }>
                        <Card className="bg-white shadow-lg border-none hover:shadow-xl transition-all duration-300 overflow-hidden group h-full">
                          <div className="relative h-full">
                            {/* Image */}
                            <div className="h-[300px]">
                              <img
                                src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${item.coverImage}`}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform"
                              />

                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            </div>

                            {/* Text */}
                            <div className="absolute bottom-0 p-6 text-white space-y-2">
                              <div className="bg-gradient-to-r from-primary to-[#101131] px-3 py-1 rounded-2xl text-xs font-bold uppercase inline-block">
                                {item.subTitle || "Event"}
                              </div>

                              <h3 className="font-anton text-lg md:text-xl uppercase leading-tight">
                                {item.title}
                              </h3>

                              <p className="text-sm">{formatDate(item.date)}</p>
                            </div>
                          </div>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}

                {/* No results */}
                {!loading && !error && gallery.length === 0 && (
                  <div className="text-center py-12 text-gray-600">
                    No results found.
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
