import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Steps from "./components/Steps.jsx";
import CatchSection from "./components/CatchSection.jsx";
import Sauces from "./components/Sauces.jsx";
import Extras from "./components/Extras.jsx";
import Reviews from "./components/Reviews.jsx";
import Visit from "./components/Visit.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="absolute -left-full top-0 z-[1000] bg-sauce text-white px-5 py-3 focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Marquee />
        <Steps />
        <CatchSection />
        <Sauces />
        <Extras />
        <Reviews />
        <Visit />
      </main>

      <Footer />
    </div>
  );
}
