"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Download } from "lucide-react";

interface DownloadItem {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  downloadUrl: string;
  downloadText: string;
}

interface SportVisitorInfoProps {
  sectionTitle?: string;
  sectionDescription?: string;
  downloads: DownloadItem[];
}

export default function SportVisitorInfo({
  sectionTitle = "Visitor Information",
  sectionDescription = "Everything you need for an unforgettable tournament experience",
  downloads,
}: SportVisitorInfoProps) {
  if (!downloads || downloads.length === 0) return null;

  return (
    <section
      id="visitors"
      className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-white">
      <div className="container px-4 md:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
            {sectionTitle}
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-montserrat text-black/80 max-w-3xl mx-auto leading-relaxed px-4">
            {sectionDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {downloads.map((item, index) => (
            <Card
              key={index}
              className="group bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden hover:bg-white/15">
              <div className="relative h-48 sm:h-64">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${item.backgroundImage}')` }}></div>
                <div className="absolute inset-0 bg-black/20 z-10">
                  <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 text-white">
                    <h3 className="text-2xl md:text-3xl font-anton tracking-tight mb-1 md:mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/90 font-montserrat text-base md:text-lg">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 md:p-8">
                <p className="font-montserrat text-black/80 text-sm md:text-base lg:text-lg mb-6 md:mb-8 leading-relaxed">
                  {item.description}
                </p>

                <a
                  href={item.downloadUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 font-montserrat font-bold border-primary-foreground text-primary-foreground hover:border-none hover:bg-transparent hover:text-black hover:underline">
                  <Download className="h-4 w-4" />
                  {item.downloadText}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}