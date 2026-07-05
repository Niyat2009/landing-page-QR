import {
  Briefcase,
  UtensilsCrossed,
  Calendar,
  Package,
  GraduationCap,
  Wifi,
} from "lucide-react";

const useCases = [
  {
    icon: Briefcase,
    title: "Business Cards & Marketing",
    description: "Share your contact info instantly.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Menu",
    description: "Link to your digital menu and reservations.",
  },
  {
    icon: Calendar,
    title: "Event Management",
    description: "Easy check-in and ticket verification.",
  },
  {
    icon: Package,
    title: "Product Packaging",
    description: "Connect customers to your product details.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Share learning materials and resources.",
  },
  {
    icon: Wifi,
    title: "WiFi Sharing",
    description: "Create QR codes for your WiFi networks.",
  },
];

export default function PerfectFor() {
  return (
    <section className="bg-blue-50 py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6 md:mb-10">
          Perfect For
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {useCases.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-4 border-l-4 border-primary shadow-sm hover:shadow-md transition-shadow">
              <item.icon className="w-6 h-6 text-primary mb-2" />
              <h3 className="text-sm font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
