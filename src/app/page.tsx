import { Experience } from "@/components/blocks/experience";
import { Hero } from "@/components/blocks/hero";
import { Products } from "@/components/blocks/products";
import { Projects } from "@/components/blocks/projects";
import { Services } from "@/components/blocks/services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Products />
      <Services />
      <Experience />
    </main>
  );
}
