import { Check } from "lucide-react";
import Link from "next/link";

export default function WebsiteFeature() {
  return (
    <section className="bg-gray-50 py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Website</h2>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              Connect your URL to a QR code so everyone can access your website quickly and easily.
            </p>
            <Link href="#" className="inline-block px-5 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-blue-700 transition-colors text-sm">
              Generate QR code for websites
            </Link>
          </div>
          <div className="flex justify-center order-first md:order-none">
            <img src="/f4b1e56673e2e554bb362a1575c5cc75528470c8.png" alt="Website QR Code Preview" className="w-full max-w-[180px] sm:max-w-xs h-auto" />
          </div>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center">
                <Check className="w-3 h-3" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">Provides quick access to your website or online store with a simple scan.</p>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center">
                <Check className="w-3 h-3" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">Update the link anytime without modifying the printed QR code.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
