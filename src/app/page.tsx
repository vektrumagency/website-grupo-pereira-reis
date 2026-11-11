import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Nav } from "@/components/nav";
import { OffMarketTeaser } from "@/components/off-market-teaser";
import { Services } from "@/components/services";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Services />
      <Manifesto />
      <OffMarketTeaser />
      <About />
      <Contact />
    </main>
  );
}
