import { Closeups } from "./Closeups";
import { Doors } from "./Doors";
import { Dunks } from "./Dunks";
import { Favorites } from "./Favorites";
import { Grounds } from "./Grounds";
import { Hero } from "./Hero";
import { Questions } from "./Questions";
import { SiteFooter } from "./SiteFooter";
import { Strip } from "./Strip";
import { UnderThousand } from "./UnderThousand";

export function Landing() {
  return (
    <>
      <main>
        <Hero />
        <Strip />
        <Favorites />
        <UnderThousand />
        <Dunks />
        <Closeups />
        <Grounds />
        <Questions />
        <Doors />
      </main>
      <SiteFooter />
    </>
  );
}
