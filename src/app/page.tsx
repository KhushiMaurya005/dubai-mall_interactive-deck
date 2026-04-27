import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import TheScale from "@/components/sections/TheScale";
import FashionAvenue from "@/components/sections/FashionAvenue";
import Entertainment from "@/components/sections/Entertainment";
import ActivateBrand from "@/components/sections/ActivateBrand";

export default function Home() {
  return (
    <main className="bg-black text-white selection:bg-gold/30">
      <Navigation />
      <Hero />
      <TheScale />
      <FashionAvenue />
      <Entertainment />
      <ActivateBrand />
    </main>
  );
}
