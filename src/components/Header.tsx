"use client";

import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl font-bold text-primary cursor-pointer"
          >
            QRFY
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollTo("product")}
              className="text-gray-700 hover:text-primary font-medium cursor-pointer"
            >
              Product
            </button>
            <button
              onClick={() => scrollTo("resource")}
              className="text-gray-700 hover:text-primary font-medium cursor-pointer"
            >
              Resource
            </button>
            <button
              onClick={() => scrollTo("faq")}
              className="text-gray-700 hover:text-primary font-medium cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#"
              className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
            >
              Log in
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-primary font-medium"
            >
              Registered
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-3">
              <button
                onClick={() => scrollTo("product")}
                className="text-gray-700 hover:text-primary font-medium px-2 py-1 text-left cursor-pointer"
              >
                Product
              </button>
              <button
                onClick={() => scrollTo("resource")}
                className="text-gray-700 hover:text-primary font-medium px-2 py-1 text-left cursor-pointer"
              >
                Resource
              </button>
              <button
                onClick={() => scrollTo("faq")}
                className="text-gray-700 hover:text-primary font-medium px-2 py-1 text-left cursor-pointer"
              >
                FAQ
              </button>
              <a
                href="#"
                className="px-6 py-2 bg-primary text-white rounded-full font-medium text-center hover:bg-blue-700 transition-colors"
              >
                Log in
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-primary font-medium px-2 py-1"
              >
                Registered
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
