"use client";

import Image from "next/image";

interface Sponsor {
  name: string;
  logo: string;
}

interface PartnerCategory {
  title: string;
  partners: Sponsor[];
}

interface SportSponsorsProps {
  titleSponsor?: Sponsor;
  associateSponsors?: Sponsor[];
  partnerCategories?: PartnerCategory[];
}

export default function SportSponsors({
  titleSponsor,
  associateSponsors = [],
  partnerCategories = [],
}: SportSponsorsProps) {
  return (
    <section
      id="partners-sponsors"
      className="w-full py-12 md:py-16 lg:py-28 xl:py-36 bg-primary-foreground px-4 md:px-6 lg:px-8">
      <div className="container">
        {/* Title Sponsor */}
        {titleSponsor && (
          <>
            <div className="">
              <h3 className="font-anton text-2xl md:text-3xl text-foreground mb-6 md:mb-8 text-center">
                Title Sponsor
              </h3>
              <div className="flex justify-center">
                <div className="flex items-center justify-center p-4 bg-white rounded-xl border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-300 min-w-[120px] md:min-w-[150px] max-w-md hover:scale-105">
                  <Image
                    src={titleSponsor.logo}
                    alt={titleSponsor.name}
                    width={400}
                    height={200}
                    className="h-28 md:h-32 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
            <hr className="border-white/10 my-10 md:my-12" />
          </>
        )}

        {/* Associate Sponsors */}
        {associateSponsors.length > 0 && (
          <>
            <div>
              <h3 className="font-anton text-2xl md:text-3xl text-foreground mb-6 md:mb-8 text-center">
                Associate Sponsors
              </h3>
              <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 max-w-6xl mx-auto">
                {associateSponsors.map((sponsor, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center p-2 bg-white rounded-lg border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 min-w-[120px] md:min-w-[140px] flex-shrink-0">
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      width={200}
                      height={120}
                      className="h-20 md:h-18 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
            <hr className="border-white/10 my-10 md:my-12" />
          </>
        )}

        {/* Partner Categories */}
        {partnerCategories.length > 0 && (
          <div className="container px-4 md:px-6 lg:px-8 mt-10 md:mt-12">
            {partnerCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div
                  className={`mb-6 md:mb-8 last:mb-0 ${
                    category.partners.length <= 3
                      ? "grid grid-cols-2 items-center justify-center"
                      : ""
                  }`}>
                  <h3 className="font-anton text-xl md:text-2xl text-foreground mb-6 md:mb-8 text-center">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 max-w-6xl mx-auto">
                    {category.partners.map((partner, index) => (
                      <div
                        key={index}
                        className="flex justify-center items-center p-2 bg-white rounded-lg border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 min-w-[120px] md:min-w-[140px] flex-shrink-0">
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={150}
                          height={80}
                          className="h-16 md:h-20 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {categoryIndex !== partnerCategories.length - 1 && (
                  <hr className="border-white/10 my-10 md:my-12" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}