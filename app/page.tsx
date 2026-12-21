import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import About from "@/components/site/About";
import Experience from "@/components/site/Experience";
import Contact from "@/components/site/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Contact />
    </main>
  );
}
