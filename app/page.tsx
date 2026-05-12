import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CredentialBand from "@/components/CredentialBand";
import StarStatement from "@/components/StarStatement";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ServiceArea from "@/components/ServiceArea";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";

export default function Home() {
  return (
    <>
      <Schema />
      <Header />
      <main className="relative z-10">
        <Hero />
        <CredentialBand />
        <StarStatement />
        <Services />
        <Process />
        <Testimonials />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
