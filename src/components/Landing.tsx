import { Closeups } from "./Closeups";
import { Dunks } from "./Dunks";
import { EnterShop } from "./EnterShop";
import { Favorites } from "./Favorites";
import { Grounds } from "./Grounds";
import { Hero } from "./Hero";
import { Questions } from "./Questions";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SizeGuide } from "./SizeGuide";
import { Strip } from "./Strip";
import { Terms } from "./Terms";
import { UnderThousand } from "./UnderThousand";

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
