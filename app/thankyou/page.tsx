"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Footer from "../footer/page";
import Header from "../header/page";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AnimatedSection from "../components/AnimatedSection/page";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function PickleballThankYouPage() {
      const router = useRouter();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/"); // Redirect to home page
          return 0;
        }
        return prev - 1;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [router]);
  return (
    <div className="flex flex-col min-h-[100dvh] ">
      <Header />
      <main className="flex-1 flex justify-center items-center px-4 py-10 bg-primary">
        {/* About Us Section */}
        <section
          id="about-us"
          className="relative w-full py-6 md:py-48 lg:py-48 xl:py-28 overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2149434129.jpg-Pl5IGdae4lH1gbGuql6IiT1Fk3J2CG.jpeg"
              alt="Aerial view of pickleball court"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-primary/70"></div>
          </div>
          <AnimatedSection>
            <div className="relative z-10 container px-4 md:px-6 lg:px-8 max-w-5xl mx-auto">
              <Card className="bg-primary-foreground backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden">
                <CardContent className="p-3 md:p-8 lg:p-12 py-12 text-center">
                  <div className="space-y-6 md:space-y-8 px-3">
                    <h2 className="font-anton text-black text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                      Thank You
                    </h2>

                    <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
                      <p className="text-base font-montserrat text-black">
                        We’ve received your registration successfully!
                      </p>
                        {/* <p className="text-base font-montserrat text-black">
                          We're excited to have you join us at the Pickleball
                          Tournament. Stay tuned — we’ll be reaching out with
                          event updates and important information soon.
                        </p> */}
                    </div>

                    <div className="pt-2 md:pt-3 m-0">
                      <Link href="/">
                        <Button
                          variant="default"
                          className="font-montserrat font-bold px-8 md:px-12 py-3 md:py-4 text-sm md:text-base lg:text-lg transition-all duration-200 shadow-lg">
                          Go to home page
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        </section>
      </main>
      <Footer />
    </div>
  );
}
