import { Bento } from "@/components/landing/bento";
import { Agents, Hero } from "@/components/landing/hero";
import { Rules } from "@/components/landing/rules";
import { SkillWall } from "@/components/landing/skill-wall";
import { FinalCta, Workflow } from "@/components/landing/workflow";

export default function Home() {
  return (
    <>
      <Hero />
      <Agents />
      <SkillWall />
      <Rules />
      <Bento />
      <Workflow />
      <FinalCta />
    </>
  );
}
