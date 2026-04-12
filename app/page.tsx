import Header from "./components/Header";
import Hero from "./components/Hero";
import SponsorsSection from "./components/SponsorsSection";
import FooterSection from "./components/FooterSection";

export default function Home() {
  return (
    <main className="bg-cream relative">
      <Header />
      <Hero />
      <SponsorsSection />
      <FooterSection />
    </main>
  );
}
