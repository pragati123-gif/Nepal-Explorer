import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import PopularDestinations from "../components/landing/PopularDestinations";
import TravelPackages from "../components/landing/TravelPackages";
import HowItWorks from "../components/landing/HowItWorks";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <PopularDestinations />
      <TravelPackages />
      <HowItWorks />
    </>
  );
}
