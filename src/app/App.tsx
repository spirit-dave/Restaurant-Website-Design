import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Menu } from "@/app/components/Menu";
import { Reviews } from "@/app/components/Reviews";
import { OrderCTA } from "@/app/components/OrderCTA";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";

import { Gallery } from "@/app/components/Gallery";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <OrderCTA />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
