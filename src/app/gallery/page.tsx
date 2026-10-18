import Image from "next/image";
import PageOrnaments from "@/components/page-ornaments";
import Gallery from "@/components/gallery";
import PageEntrance from "@/components/motion/page-entrance";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "The visual journal",
  "An editorial journey through coffee, craft, warm light and the quiet pleasures that inspire Brewly.",
  "/gallery",
);
export default function GalleryPage() {
  return (
    <PageEntrance className="journal-page">
      <PageOrnaments kind="gallery" />
      <section className="journal-opening scene-pad">
        <div className="journal-header-photo" aria-hidden="true">
          <Image
            src="/images/hot-coffee.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <p className="editorial-label">The gallery</p>
        <h1 className="route-display">
          <span className="mask-line">
            <span>Notes on</span>
          </span>
          <span className="mask-line">
            <span>
              <em>the everyday.</em>
            </span>
          </span>
        </h1>        
      </section>
      <Gallery />
    </PageEntrance>
  );
}
