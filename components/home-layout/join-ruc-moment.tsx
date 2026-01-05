"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { ArrowUpRight } from "lucide-react";

interface JoinRucMovementProps {
  joinRucData: any;
}

export default function JoinRucMovement({ joinRucData }: JoinRucMovementProps) {
  if (!joinRucData) return null;

  return (
    <section className={`${joinRucData?.cards.length ? "md:px-[2.4%] px-[3.4%]" : "px-0"} bg-white  w-full`}>   
      <div
        className={`relative bg-cover bg-center bg-no-repeat ${joinRucData?.cards.length ? "rounded-xl" : ""} overflow-hidden`}
        style={{
          backgroundImage: `url(${joinRucData?.backgroundImage})`,
        }}>
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 w-full h-full flex items-center py-20">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 lg:px-16">
            <AnimatedSection>
              <div className="flex flex-col justify-center space-y-8 lg:pr-8">
                <h2 className="font-anton text-3xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase">
                  {joinRucData?.heading}
                </h2>
                <p className="text-sm md:text-base lg:text-lg font-montserrat text-gray-200 mb-8">
                  {joinRucData?.subheading}
                </p>

                <Link href={joinRucData?.mainButtonLink || "#"}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg font-montserrat bg-transparent">
                    {joinRucData?.mainButtonLabel}
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            <div className="flex flex-col justify-center space-y-6 lg:pl-8">
              {joinRucData?.cards?.map((item, index) => (
                <AnimatedSection key={index} delay={0.2 * index}>
                  <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 flex gap-6 hover:bg-white hover:shadow-2xl transition-all duration-100 transform hover:scale-[1.02] cursor-pointer group border border-white/20">
                    <div className="flex-1 min-w-0 flex md:flex-row flex-col justify-between md:gap-6 gap-3 md:items-center items-start ">
                      <div>
                        <h3 className="text-black text-xl font-black tracking-wide mb-1">
                          {item.title}
                        </h3>
                        <p className="text-black text-sm md:text-base lg:text-lg font-montserrat max-w-lg">
                          {item.description}
                        </p>
                      </div>

                      {item.buttonLabel && item.buttonLink && (
                      <Link href={item.buttonLink}>
                        <Button
                          variant="link"
                          size="lg"
                          className="underline font-semibold p-0 font-montserrat justify-start">
                          {item.buttonLabel}
                          <ArrowUpRight className="w-4 h-4 hover:ml-2" />
                        </Button>
                      </Link>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}