import Link from "next/link";

const steps = [
  {
    title: "Choose the content of your QR code",
    description:
      "Select from a wide variety of options: PDF, menu, video, business cards, web, apps, etc.",
    image: "/homepage-step-1.webp",
  },
  {
    title: "Customize and design it to measure",
    description:
      "Fill in all the information and use our design tool to make your QR unique.",
    image: "/qr image.png",
  },
  {
    title: "Download your QR code",
    description:
      "Free for 7 days. To keep using your Dynamic QR codes, a subscription is required.",
    image: "/person-scanning-qr-code.jpg",
  },
];

export default function HowToCreate() {
  return (
    <section className="bg-gray-50 py-6 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6 md:mb-12">
          How to create a QR code?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 mb-6 md:mb-10">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-50 rounded-2xl h-32 sm:h-40 flex items-center justify-center mb-3 overflow-hidden">
                {index === 1 ? (
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-24 h-24 object-contain drop-shadow-md"
                  />
                ) : (
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-xs text-gray-500">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="#"
            className="inline-block px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
          >
            Create QR code
          </Link>
        </div>
      </div>
    </section>
  );
}
