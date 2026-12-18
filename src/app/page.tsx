import { Experience } from "@/components/blocks/experience";
import { Hero } from "@/components/blocks/hero";
import { Projects } from "@/components/blocks/projects";
import { Services } from "@/components/blocks/services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Services />
      <Projects />
    </main>
  );
}
