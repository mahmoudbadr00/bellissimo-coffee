import { Hero } from "@/components/hero/Hero";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { Signature } from "@/components/sections/Signature";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Story } from "@/components/sections/Story";
import { ThePlace } from "@/components/sections/ThePlace";
import { DayToNight } from "@/components/sections/DayToNight";
import { Gallery } from "@/components/gallery/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { Delivery } from "@/components/sections/Delivery";
import { Location } from "@/components/location/Location";
import { Contact } from "@/components/contact/Contact";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <div className="sticky top-0 z-0">
        <Hero />
      </div>
      <BrandStatement />
      <Signature />
      <MenuPreview />
      <Story />
      <ThePlace />
      <DayToNight />
      <Gallery />
      <Reviews />
      <Delivery />
      <Location />
      <Contact />
      <SocialFeed />
      <FinalCTA />
    </>
  );
}
