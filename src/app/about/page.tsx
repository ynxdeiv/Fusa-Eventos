import HeroAbout from "@/components/about/hero";
import { ValuesAbout } from "@/components/about/values";
import { SocialProof } from "@/components/about/social-proof";
import Timeline from "@/components/about/about-timeline";
import { Separator } from "@/components/ui/separator";
import { FusaLogoAbout } from "@/components/icons";

export default function AboutPage() {
  return (
    <>
      <HeroAbout />
      <Separator className="bg-bar my-8 w-full" />
      <Timeline />
      <FusaLogoAbout className="h-auto w-full overflow-hidden" />
      <ValuesAbout />
      <SocialProof />
      <Separator className="bg-bar my-8 h-[1px] w-full" />
      <div className="text-center text-[24px] text-white">
        <h3 className="mb-8 text-center text-xl font-bold text-white md:text-5xl">
          Algumas memórias têm <span className="text-bar">trilha sonora</span>
          <br />A gente só ajuda a <span className="text-bar">dar play.</span>
        </h3>
      </div>
    </>
  );
}
