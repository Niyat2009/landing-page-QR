import Link from "next/link";

export default function QRCollection() {
  return (
    <section className="bg-gray-50 py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">
          Explore our extensive collection of QR codes
        </h2>
        <p className="text-center text-gray-500 text-sm mb-5">
          QR codes can contain a wide range of content and at QRFY we offer them all.
        </p>

        <div className="relative rounded-2xl overflow-hidden mb-8">
          <img src="/c7469e8abaef594a622ff9b3f4ab76d54b9895cd.png" alt="Invitation card" className="w-full h-48 sm:h-64 md:h-80 object-cover object-center" />
          {/* subtle gradient only at the bottom so text is readable */}
          <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-8 left-8 md:bottom-10 md:left-10">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight drop-shadow">
              Create a unique invitation for an unforgettable event.
            </h3>
            <Link
              href="#"
              className="inline-block px-6 py-2 border border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors text-sm"
            >
              See more
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="#"
            className="inline-block px-6 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
          >
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}
