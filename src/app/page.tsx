import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Vacancies from "@/components/Vacancies";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { faqSchema, organizationSchema } from "@/lib/structured-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <div id="top">
      <JsonLd data={organizationSchema} />
      <JsonLd data={faqSchema} />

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