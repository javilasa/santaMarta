import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Apartments from "@/components/Apartments";
import Activities from "@/components/Activities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Apartments />
      <Activities />
      <Contact />
      <Footer />
    </main>
  );
}
