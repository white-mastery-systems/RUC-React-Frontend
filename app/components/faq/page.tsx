"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "How can I join or play in RUC events?",
      answer:
        "You can register through our website or follow our social channels for event updates. Whether you’re a pro or just starting, we welcome you to rise with us.",
    },
    {
      question: "I’m not an athlete, can I still be part of RUC?",
      answer:
        "Absolutely! RUC isn’t only about players. Fans, creators, volunteers, and partners all make the community stronger. There’s space for everyone.",
    },
    {
      question: "What sports does RUC focus on?",
      answer:
        "We’re starting with pickleball and expanding into more exciting formats that blend sport, culture, and entertainment.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
        {/* Left Image */}
        <div className="relative h-[400px] md:h-[500px] w-full">
          <Image
            src="https://plus.unsplash.com/premium_photo-1723636807748-255beefb7925?q=80&w=1170&auto=format&fit=crop"
            alt="Golf player"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          {/* <p className="text-gray-600 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo
          </p> */}

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-gray-100 rounded-xl cursor-pointer overflow-hidden transition-all duration-500"
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              >
                <div className="flex justify-between items-center p-4">
                  <h3
                    className={`font-semibold text-sm ${
                      openIndex === idx
                        ? "text-primary"
                        : "text-black"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 transform transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180 text-primary" : "text-black"
                    }`}
                  />
                </div>
                <div
                  ref={(el) => (contentRefs.current[idx] = el)}
                  style={{
                    maxHeight:
                      openIndex === idx
                        ? contentRefs.current[idx]?.scrollHeight + "px"
                        : "0px",
                  }}
                  className="px-4 text-gray-600 text-sm leading-relaxed transition-all duration-500"
                >
                  <p className="py-2">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
