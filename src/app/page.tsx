import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Vacancies from "@/components/Vacancies";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <div id="top">
      <Header />

      <main>
        <Hero />
        <About />
        <Vacancies />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}