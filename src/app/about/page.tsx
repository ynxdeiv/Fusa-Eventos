"use client";
import HeroAbout from "@/components/about/hero";
import { ValuesAbout } from "@/components/about/values";
import { SocialProof } from "@/components/about/social-proof";
import Timeline from "@/components/about/about-timeline";
export default function AboutPage() {
  return (
    <>
      <HeroAbout />
      <Timeline />
      <ValuesAbout />
      <SocialProof />
    </>
  );
}
