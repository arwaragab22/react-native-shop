import Hero from "@/components/Hero/Hero";
import Newarrival from "@/components/Newarrivals/Newarrival";
import DressStyleSection from "@/components/sections/DressStyleSection";
import Testimonials from "@/components/testimonials/Testimonials";

function Home() {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <Hero />
      <Newarrival />
      <DressStyleSection />
      <Testimonials />
    </div>
  );
}

export default Home