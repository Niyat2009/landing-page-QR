"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const cards = [
  {
    title: "Business cards",
    description:
      "Include a QR code on your business cards and make a difference with other professionals: QRFY will allow you to share business information.",
    image: "/business-card.jpg",
  },
  {
    title: "Pamphlets",
    description:
      "Make educational flyers and share information with your students, patients or clients, including a simple. Expand your printed texts and make them interactive with a simple scan.",
    image: "/pamphlets.jpg",
  },
  {
    title: "Brochures",
    description:
      "Make educational flyers and share information with your students, patients or clients, including a simple. Expand your printed texts and make them interactive with a simple scan.",
    image: "/Brochures.jpg",
  },
];

export default function MarketingStrategy() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <section className="bg-white py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-10 max-w-3xl">
          Discover how to use QR codes to boost your marketing strategy.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 mb-5">
          {cards.map((card, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-36 bg-gray-200">
                <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{card.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <Link
            href="#"
            className="px-6 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-colors"
          >
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}
