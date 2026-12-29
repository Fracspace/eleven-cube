import SvgDefs from "@/components/SvgDefs";
import Header from "@/components/Header";
import Story from "@/components/Story";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import Marketing from "@/components/Marketing";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Cta from "@/components/Cta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollEngine from "@/components/ScrollEngine";

export default function Home() {
  return (
    <>
      <SvgDefs />
      <Header />
      <main>
        <Story />
        <Manifesto />
        <Services />
        <Marketing />
        <Work />
        <Process />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <ScrollEngine />
    </>
  );
}
