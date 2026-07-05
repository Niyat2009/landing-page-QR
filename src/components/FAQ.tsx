"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "what is QR code?",
    answer:
      "A QR code (Quick Response code) is a type of matrix barcode that can store information such as URLs, text, contact details, and more. It can be scanned using a smartphone camera to quickly access the encoded data.",
  },
  {
    question: "Know the benefits of using QR",
    answer:
      "QR codes offer numerous benefits including instant access to digital content, cost-effective marketing, easy tracking and analytics, contactless interactions, and the ability to update content without changing the printed code.",
  },
  {
    question: "How to start using QR?",
    answer:
      "Getting started with QRFY is simple. Choose the type of QR code you want to create, enter your content, customize the design, and download your QR code. You can start for free and upgrade as your needs grow.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">
          Everything you need to know to get started
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6 md:mb-10 max-w-2xl mx-auto">
          Basic concepts and steps to start enjoying the benefits of using QR.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          <div className="flex justify-center order-last md:order-first">
            <img src="/991043276c591c7086d287e0a1f264f811dea55f%20(1).png" alt="QR Code Illustration" className="w-full max-w-[140px] sm:max-w-[200px] h-auto" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-200"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="text-lg text-gray-900">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <p className="pb-4 text-gray-500 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
