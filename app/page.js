import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-milk-50">
      <Navbar />
      <Hero />
      <div className="bg-milk-50">
        <About />
      </div>
      <Skills />
      <Services />
      <div className="bg-milk-50">
        <Projects />
      </div>
      <Contact />
      <Footer />
    </div>
  );
}
