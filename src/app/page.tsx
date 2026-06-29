import LanguageProvider from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Cocktails from "@/components/Cocktails";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Cocktails />
      <Experience />
      <Gallery />
      <Contact />
      <Footer />
    </LanguageProvider>
  );
}
