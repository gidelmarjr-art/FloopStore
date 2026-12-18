import { Closeups } from "@/features/landing/sections/Closeups";
import { Dunks } from "@/features/landing/sections/Dunks";
import { EnterShop } from "@/features/landing/sections/EnterShop";
import { Favorites } from "@/features/landing/sections/Favorites";
import { Grounds } from "@/features/landing/sections/Grounds";
import { Hero } from "@/features/landing/sections/Hero";
import { Questions } from "@/features/landing/sections/Questions";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SizeGuide } from "@/components/SizeGuide";
import { Strip } from "@/features/landing/sections/Strip";
import { Terms } from "@/components/Terms";
import { UnderThousand } from "@/features/landing/sections/UnderThousand";

export function Landing() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Strip />
        <Favorites />
        <Terms />
        <UnderThousand />
        <Dunks />
        <Closeups />
        <SizeGuide />
        <Grounds />
        <Questions />
        <EnterShop />
      </main>
      <SiteFooter />
    </>
  );
}
