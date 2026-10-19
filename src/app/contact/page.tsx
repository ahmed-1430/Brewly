import PageOrnaments from "@/components/page-ornaments";
import Image from "next/image";
import ContactForm from "@/components/contact-form";
import PageEntrance from "@/components/motion/page-entrance";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "A conversation with Brewly",
  "A question, a thought, a special occasion. Begin a conversation with Brewly.",
  "/contact",
);
export default function Contact() {
  const enabled = Boolean(
    process.env.RESEND_API_KEY &&
    process.env.CONTACT_FROM &&
    process.env.CONTACT_TO,
  );
  return (
    <PageEntrance className="contact-editorial">
      <PageOrnaments kind="contact" />
      <section className="contact-editorial-opening scene-pad">
        <p className="editorial-label">Contact</p>
        <h1 className="route-display">
          <span className="mask-line">
            <span>Let’s begin</span>
          </span>
          <span className="mask-line">
            <span>
              <em>a conversation.</em>
            </span>
          </span>
        </h1>
        <div className="contact-stamp" data-page-image>
          <Image
            src="/images/coffee.jpg"
            alt="A quiet cup of espresso"
            fill
            sizes="(max-width:767px) 35vw, 18vw"
          />
        </div>
        <p className="contact-opening-note">
          A question, a thought, a special occasion.
          <br />
          There’s always room for a hello.
        </p>
      </section>
      <section className="contact-layout scene-pad">
        <ContactForm enabled={enabled} />
        <aside className="contact-aside">
          <h2>
            Visit details
            <br />
            <em>coming soon.</em>
          </h2>
          <p className="sample-note">
            Location, opening hours and contact details will be shared here.
          </p>
        </aside>
      </section>
    </PageEntrance>
  );
}
