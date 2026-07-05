import Link from "next/link";

const features = [
  {
    title: "Complete analytics",
    description: "Understand performance with detailed data",
    large: true,
  },
  {
    title: "Editing and management of QRs",
    description: "Customize and organize your QRs.",
  },
  {
    title: "Dynamic QR Codes",
    description: "QR codes that can be updated in real time",
  },
  {
    title: "Unlimited Contributing Users",
    description: "Manage your QR codes as a team",
  },
  {
    title: "Variety of download formats",
    description: "Expand the possibilities of use of your QRs",
  },
  {
    title: "Templates",
    description: "Save and reuse your own designs",
  },
  {
    title: "Static QR",
    description: "Permanent QR codes",
  },
  {
    title: "Bulk creation and download",
    description: "Generate and download QRs on a large scale",
  },
  {
    title: "Google and Facebook pixel integration",
    description: "Improve the analysis of your digital campaigns",
    large: true,
  },
  {
    title: "Custom Domain",
    description: "Strengthen your brand with your own domain",
  },
  {
    title: "Password access protection",
    description: "",
  },
  {
    title: "Event tracking",
    description: "",
  },
];

export default function MarketingPlatform() {
  return (
    <section className="bg-blue-50 py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6 md:mb-10">
          Your all-in-one marketing platform
        </h2>
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            <div className="col-span-2 sm:col-span-1 md:col-span-1 border border-gray-200 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[0].title}</h3>
              <p className="text-xs md:text-sm text-gray-500 mb-3">{features[0].description}</p>
              <div className="bg-gray-50 rounded-lg h-20 p-3">
                <svg className="w-full h-full text-gray-300" viewBox="0 0 200 80">
                  <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    points="0,60 30,55 60,50 90,40 120,35 150,20 180,10 200,5"
                  />
                  <line x1="0" y1="70" x2="200" y2="70" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[1].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[1].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[2].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[2].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[3].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[3].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[4].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[4].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[5].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[5].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[6].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[6].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[7].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[7].description}</p>
            </div>

            <div className="col-span-2 border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[8].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[8].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[9].title}</h3>
              <p className="text-xs md:text-sm text-gray-500">{features[9].description}</p>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[10].title}</h3>
            </div>

            <div className="border border-gray-200 rounded-xl p-3 md:p-5">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">{features[11].title}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <Link
          href="#"
          className="inline-block px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
        >
          Create QR code
        </Link>
      </div>
    </section>
  );
}
