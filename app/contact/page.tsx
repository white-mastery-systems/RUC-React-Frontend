"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Footer from "../footer/page";
import React, { useState } from "react";
import AnimatedSection from "../components/AnimatedSection/page";
import { MegaMenuHeader } from "../components/megaheader/MegaMenuHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function AboutPag() {
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Form Submitted:", data);
    reset();
  };

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <MegaMenuHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `url("/images/hero-banner.jpg")`,
          }}
        >
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
            <h1 className="flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg">
              <span className="text-white">Contact</span>
              <span className="outline-text">RUC</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 py-5">
              Step into the arena of high-stakes battles, electric crowds, and
              unforgettable moments of the pickleball tournament.
            </p>
          </div>
        </section>

        {/* Contact details */}
        <div className="bg-white px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left Column - Main Heading */}
              <div>
                <p className="text-primary text-lg font-bold mb-4 tracking-wide uppercase">
                  GET IN TOUCH
                </p>
                <h2 className="font-anton text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase text-black">
                 Let’s build something together
                </h2>
              </div>

              {/* Right Column - Office Locations */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-primary text-lg font-bold mb-4 tracking-wide uppercase">
                    RUC Sports and Life Foundation
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                      <p className="text-gray-800">
                        New No. 29 (Old No. 14), Raman Street, T. Nagar, Chennai
                        - 600017, Tamil Nadu, India
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-800">+44 20 7946 0958</p>
                      <p className="text-gray-800">
                        info@riseupchampionship.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact us section */}
        <section className="w-full py-10 bg-white">
          <AnimatedSection>
            <div className="relative w-full bg-white">
              {/* Full Width Map */}
              <div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d817.122374039445!2d80.2437663154856!3d13.04133910191233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52664e07c2c609%3A0x2406be8ea964acb8!2s14%2C%20Raman%20St%2C%20near%20ICICI%20Bank%2C%20T.%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600017!5e0!3m2!1sen!2sin!4v1755528968390!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0, filter: "grayscale(100%) invert(92%) contrast(83%)", }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Form Section */}
              <div className="px-4">
                <div className="p-8 border border-gray-200 relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-4xl bg-gray-100 rounded-xl shadow-xl">
                  <h2 className="text-center font-anton text-3xl md:text-4xl lg:text-5xl uppercase mb-8 text-black">
                    Let's talk. Have a project in mind?
                  </h2>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    {/* Name */}
                    <div className="flex flex-col">
                      <input
                        {...register("name")}
                        type="text"
                        placeholder="Your Name"
                        className="px-4 py-3 rounded-md border border-gray-300 bg-gray-50"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="Your Email"
                        className="px-4 py-3 rounded-md border border-gray-300 bg-gray-50"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col md:col-span-2">
                      <input
                        {...register("subject")}
                        type="text"
                        placeholder="Subject"
                        className="px-4 py-3 rounded-md border border-gray-300 bg-gray-50"
                      />
                      {errors.subject && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col md:col-span-2">
                      <textarea
                        {...register("message")}
                        placeholder="Your Message"
                        rows={5}
                        className="px-4 py-3 rounded-md border border-gray-300 bg-gray-50 text-black"
                      ></textarea>
                      {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Button */}
                    <div className="md:col-span-2 flex justify-center">
                      <Button
                        type="submit"
                        className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg transition"
                      >
                        Send Message
                      </Button>
                    </div>
                  </form>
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
