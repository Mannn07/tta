import BackToTop from "./components/BackToTop";
import BrandShowcase from "./components/BrandShowcase";
import AboutUs from "./components/AboutUs";
import Team from "./components/Team";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollProgress from "./components/ScrollProgress";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <div className="bg-brand text-white font-archivo overflow-x-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Marquee Banner */}
      <Marquee />

      {/* Brand Showcase / About */}
      <BrandShowcase />

      {/* Detailed About Us */}
      <AboutUs />

      {/* Services Section */}
      <Services />

      {/* Projects Portfolio */}
      <Projects />

      {/* Meet the Team */}
      <Team />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Form */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
}

export default App;
