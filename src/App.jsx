import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Services from "./components/Services";
import Coverage from "./components/Coverage";
import Process from "./components/Process";
import VisualBreak from "./components/VisualBreak";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Coverage />
        <Process />
        <VisualBreak />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
