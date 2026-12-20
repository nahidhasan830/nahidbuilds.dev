import { Experience } from "@/components/blocks/experience";
import { Hero } from "@/components/blocks/hero";
import { Products } from "@/components/blocks/products";
import { Projects } from "@/components/blocks/projects";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Products />
      <Projects />
    </main>
  );
}
