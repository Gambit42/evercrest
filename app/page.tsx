import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Gallery from "@/src/components/Gallery";
import FeaturedListings from "@/src/components/FeaturedListings";
import Approach from "@/src/components/Approach";
import Stats from "@/src/components/Stats";
import CallToAction from "@/src/components/CallToAction";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <div
      className="min-h-svh flex flex-col bg-white"
      style={{ fontFamily: "var(--font-barlow), sans-serif" }}
    >
      <Navbar />

      <main className="flex flex-col">
        {/* Hero — given room to breathe; the headline is the focus. */}
        <Hero />
        <Gallery />

        {/* Landing sections — each its own component, placeholder content for now. */}
        <FeaturedListings />
        <Approach />
        <Stats />
        <CallToAction />

        <div className="pt-16 md:pt-20 border-t" style={{ borderColor: "#e8e8e8" }}>
          <Footer />
        </div>
      </main>
    </div>
  );
}
