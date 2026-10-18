import PageOrnaments from "@/components/page-ornaments";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageEntrance from "@/components/motion/page-entrance";
import { Reveal } from "@/components/motion/story";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "The spirit of Brewly",
  "Discover Brewly’s philosophy of considered coffee, sincere hospitality and the small things that make the everyday beautiful.",
  "/about",
);
export default function About() {
  return (
    <PageEntrance className="story-page">
      <PageOrnaments kind="story" />
      <section className="story-opening scene-pad">
        <div className="story-header-photo" aria-hidden="true">
          <Image
            src="/images/cappucino-coffee.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <p className="editorial-label">Our story</p>
        <h1 className="route-display">
          <span className="mask-line">
            <span>A quieter kind</span>
          </span>
          <span className="mask-line">
            <span>
              <em>of extraordinary.</em>
            </span>
          </span>
        </h1>
        <div className="story-opening-bottom">
          <p>
            Brewly begins with a simple belief:
            <br />
            the everyday deserves our attention.
          </p>
        </div>
      </section>
      <section className="story-belief scene-pad">
        <span className="editorial-label">A little more present</span>
        <Reveal>
          <h2>
            The cup is small.
            <br />
            <em>The moment isn’t.</em>
          </h2>
        </Reveal>
        <div className="story-belief-copy">
          <span aria-hidden="true">✳</span>
          <p>
            Considered coffee and sincere hospitality. That is the experience we
            are building.
          </p>
          <p>A place for quiet mornings and long conversations.</p>
        </div>
      </section>
      <section id="craft" className="story-craft scene-pad">
        <div className="story-craft-images">
          <div className="story-craft-large" data-page-image>
            <Image
              src="/images/coffee.jpg"
              alt="The rich texture of espresso crema"
              fill
              sizes="(max-width:767px) 85vw, 45vw"
            />
          </div>
          <div className="story-craft-small" data-page-image>
            <Image
              src="/images/pour.webp"
              alt="A barista carefully pouring milk into coffee"
              fill
              sizes="(max-width:767px) 50vw, 23vw"
            />
          </div>
        </div>
        <div className="story-craft-copy">
          <p className="editorial-label">Attention is everything</p>
          <h2>
            The small things
            <br />
            <em>are the whole thing.</em>
          </h2>
          <p>From preparation to your welcome, thoughtful details matter.</p>
          <p>
            Sourcing and ingredient details will follow as our menu takes shape.
          </p>
        </div>
      </section>
      <section className="story-values scene-pad">
        <p className="editorial-label">Our quiet constants</p>
        {[
          { title: "Attention", text: "Care in every detail." },
          {
            title: "Warmth",
            text: "Make hospitality feel natural. A thoughtful welcome can change the shape of someone’s day.",
          },
          {
            title: "Simplicity",
            text: "Good ingredients. Space to enjoy them.",
          },
        ].map((value, index) => (
          <Reveal key={value.title}>
            <article>
              <span>0{index + 1}</span>
              <h2>{value.title}</h2>
              <p>{value.text}</p>
            </article>
          </Reveal>
        ))}
      </section>
      <section className="story-end scene-pad">
        <h2>
          We’re making room.
          <br />
          <em>For you.</em>
        </h2>
        <Link href="/contact" className="editorial-link">
          Find your next moment <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </section>
    </PageEntrance>
  );
}
