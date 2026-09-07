import type { Metadata } from "next";
import { MenuExplorer } from "@/components/menu/MenuExplorer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Bellissimo Coffee Benha menu: hot drinks, cold drinks, sandwiches and bakery, waffles and pancakes, tarts and cinnamon rolls, cakes and cheesecakes. 108 items, 35 to 130 EGP.",
};

export default function MenuPage() {
  return <MenuExplorer />;
}
