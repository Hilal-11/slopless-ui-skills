import { Bento } from "@/components/landing/bento";
import { Agents, Hero } from "@/components/landing/hero";
import { Rules } from "@/components/landing/rules";
import { FinalCta, Workflow } from "@/components/landing/workflow";

export default function Home() {
  return (
    <>
      <Hero />
      <Agents />
      <Rules />
      <Bento />
      <Workflow />
      <FinalCta />
    </>
  );
}
