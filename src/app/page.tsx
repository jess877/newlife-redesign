import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Conditions } from "@/components/Conditions";
import { Marquee } from "@/components/Marquee";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { Team } from "@/components/Team";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ background: "#F5EFE4", color: "#2A2520", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Conditions />
      <Marquee />
      <Process />
      <Testimonials />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
