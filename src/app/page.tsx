import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowToCreate from "@/components/HowToCreate";
import PerfectFor from "@/components/PerfectFor";
import GenerateTypes from "@/components/GenerateTypes";
import WebsiteFeature from "@/components/WebsiteFeature";
import MarketingPlatform from "@/components/MarketingPlatform";
import MarketingStrategy from "@/components/MarketingStrategy";
import QRCollection from "@/components/QRCollection";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <Hero />
      <HowToCreate />
      <PerfectFor />
      <div id="product" className="scroll-mt-16">
        <GenerateTypes />
        <WebsiteFeature />
      </div>
      <div id="resource" className="scroll-mt-16">
        <MarketingPlatform />
        <MarketingStrategy />
      </div>
      <QRCollection />
      <div id="faq" className="scroll-mt-16">
        <FAQ />
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
