import SmoothScroll from "../components/landing/SmoothScroll";
import Nav from "./_c/Nav";
import Hero from "./_c/Hero";
import Logos from "./_c/Logos";
import Platform from "./_c/Platform";
import Statement from "./_c/Statement";
import ShieldRings from "./_c/ShieldRings";
import Capabilities from "./_c/Capabilities";
import Method from "./_c/Method";
import Compliance from "./_c/Compliance";
import Proof from "./_c/Proof";
import FinalCTA from "./_c/FinalCTA";
import Footer from "./_c/Footer";

export default function LandingPage() {
  return (
    <SmoothScroll>
      <div className="ax-grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Platform />
        <Statement />
        <ShieldRings />
        <Capabilities />
        <Method />
        <Compliance />
        <Proof />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
