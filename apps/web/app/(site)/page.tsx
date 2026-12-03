import { Bento } from "@/components/landing/bento";
import { Agents, Hero } from "@/components/landing/hero";
import { Native } from "@/components/landing/native";
import { Rules } from "@/components/landing/rules";
import { FinalCta, Statement, Workflow } from "@/components/landing/workflow";

export default function Home() {
  return (
    <>
      <Hero />
      <Agents />
      <Rules />
      <Bento />
      <Native />
      <Workflow />
      <Statement />
      <FinalCta />
    </>
  );
}
