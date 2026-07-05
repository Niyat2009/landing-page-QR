"use client";

import { useState } from "react";
import Image from "next/image";

const types = [
  { id: "website", label: "Website", icon: "/icon-website.png" },
  { id: "pdf",     label: "PDF",     icon: "/icon-pdf.png" },
  { id: "image",   label: "Image",   icon: "/icon-image.png" },
  { id: "vcard",   label: "vCard",   icon: "/icon-vcard.png", plus: true },
  { id: "product", label: "Product", icon: "/icon-product.png" },
  { id: "text",    label: "Text",    icon: "/icon-text.png" },
  { id: "video",   label: "Video",   icon: "/icon-video.png", plus: true },
];

export default function GenerateTypes() {
  const [activeType, setActiveType] = useState("website");

  return (
    <section className="bg-white py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2 md:mb-3">
          Generate different types of QR Codes
        </h2>
        <p className="text-center text-gray-500 text-sm md:text-base mb-6 md:mb-10 max-w-2xl mx-auto">
          QR codes can hold a large amount of content and at QRFY, we offer them all.
        </p>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 justify-items-center">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={`w-full flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl transition-all border-2 ${
                activeType === type.id ? "bg-white border-[#1D59F9]" : "border-transparent hover:bg-gray-50"
              }`}
            >
              <div className={`w-9 h-9 md:w-12 md:h-12 rounded-xl flex items-center justify-center p-1.5 ${
                activeType === type.id ? "bg-white" : "bg-gray-100"
              }`}>
                <Image src={type.icon} alt={type.label} width={36} height={36} className="w-full h-full object-contain" />
              </div>
              <span className={`text-[10px] md:text-xs font-medium text-center leading-tight ${
                activeType === type.id ? "text-primary" : "text-gray-500"
              }`}>{type.label}</span>
              {type.plus && <span className="text-[8px] bg-primary text-white px-1 py-0.5 rounded font-bold">PLUS</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
