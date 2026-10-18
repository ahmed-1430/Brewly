import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MenuCollection from "@/components/menu-collection";
import MenuOrnaments from "@/components/menu-ornaments";
import PageEntrance from "@/components/motion/page-entrance";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "The coffee collection",
  "Explore Brewly’s considered collection of espresso, signature coffee, slow brews and pastry pairings.",
  "/menu",
);
export default function Menu() {
  return (
    <PageEntrance className="catalogue-page">
      <MenuOrnaments />
      <section className="catalogue-opening scene-pad">
        <div>
          <p className="editorial-label">The menu</p>
          <h1 className="route-display">
            <span className="mask-line">
              <span>A study in</span>
            </span>
            <span className="mask-line">
              <span>
                <em>good taste.</em>
              </span>
            </span>
          </h1>        
        </div>
        <figure data-page-image>
          <Image
            src="/images/coffee.jpg"
            alt="A considered cup of espresso in warm light"
            fill
            sizes="(max-width:767px) 80vw, 38vw"
          />
        </figure>
      </section>
      <MenuCollection />
      <section className="catalogue-closing scene-pad">
        <h2>
          Good taste.
          <br />
          <em>Better company.</em>
        </h2>
        <Link href="/contact" className="editorial-link">
          Begin your Brewly experience{" "}
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </section>
    </PageEntrance>
  );
}
