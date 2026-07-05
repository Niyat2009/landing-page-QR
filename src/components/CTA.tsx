import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-primary py-6 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">Ready to Create Your QR Codes?</h2>
        <p className="text-blue-100 text-sm mb-5">Join thousands of users who trust QRFY for their QR code needs.</p>
        <Link href="#" className="inline-block px-8 py-3 bg-white text-primary rounded-full font-medium hover:bg-blue-50 transition-colors">
          Start Creating Now
        </Link>
      </div>
    </section>
  );
}
