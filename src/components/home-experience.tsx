'use client';

import Image from 'next/image';
import HeroFilm from '@/components/motion/hero-film';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const chapters = [
  { title: 'It begins with character.', label: 'The bean', image: '/images/coffee-beans.jpg', alt: 'Roasted coffee beans spilling from a cream ceramic cup', text: 'Every cup begins with aroma, texture and character.', detail: '01 / Character', crop: 'bean-crop' },
  { title: 'Care becomes a craft.', label: 'The craft', image: '/images/coffee-crafts.jpg', alt: 'A barista pouring milk into a cup to create latte art', text: 'A measured dose and attention to every detail.', detail: '02 / Attention', crop: 'craft-crop' },
  { title: 'A little anticipation.', label: 'The pour', image: '/images/pour.webp', alt: 'A barista pouring textured milk into a cup', text: 'Fresh aroma. Warm ceramic. Your first sip.', detail: '03 / Anticipation', crop: 'pour-crop' },
  { title: 'And then, your moment.', label: 'The moment', image: '/images/brewly-atmosphere.jpg', alt: 'Two people enjoying drinks and conversation at a wooden cafe table', text: 'A cup, a conversation and a moment of your own.', detail: '04 / Connection', crop: 'moment-crop' },
];

const creations = [
  { title: 'The Espresso', category: 'Pure expression', image: '/images/coffee.jpg', alt: 'Espresso with golden crema in a dark cup', description: 'Small in size. Generous in character. A concentrated invitation to taste a little more closely.', note: 'Concentrated / aromatic / lingering' },
  { title: 'Velvet Flat White', category: 'Silk, in a cup', image: '/images/pour.webp', alt: 'A barista pouring textured milk into coffee', description: 'Espresso, softened by finely textured milk. A balance of warmth, body and a lingering, gentle finish.', note: 'Silky / rounded / comforting' },
  { title: 'The Golden Pairing', category: 'A quiet indulgence', image: '/images/pastries.webp', alt: 'Golden croissants on a baking tray', description: 'Flaky layers, a warm cup and no reason to rush. Some pleasures are beautifully uncomplicated.', note: 'Buttery / crisp / comforting' },
];

export default function HomeExperience() {
  const root = useRef<HTMLDivElement>(null);
  const [creation, setCreation] = useState(0);
  const reduced = useReducedMotion();
  const current = creations[creation];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const opening = gsap.timeline({ defaults: { ease: 'power3.out' } });
        opening.fromTo('.opening-visual', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.25 })
          .fromTo('.opening-visual img, .opening-visual video', { scale: 1.15 }, { scale: 1, duration: 2.1 }, 0)
          .from('.opening-prelude', { y: 16, autoAlpha: 0, duration: 0.7 }, 0.25)
          .from('.opening-title .mask-line > span', { yPercent: 110, rotate: 3, stagger: 0.16, duration: 1.2 }, 0.45)
          .from('.opening-support > *', { y: 24, autoAlpha: 0, stagger: 0.14, duration: 0.8 }, 1)
          .from('.opening-foot', { y: 14, autoAlpha: 0, duration: 0.7 }, 1.55);

        gsap.from('.different-title .mask-line > span', { yPercent: 105, stagger: 0.13, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: '.different-title', start: 'top 83%', once: true } });
        gsap.from('.different-photo', { clipPath: 'inset(0 0 100% 0)', y: 45, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.different-photo', start: 'top 88%', once: true } });

        gsap.utils.toArray<HTMLElement>('[data-editorial-reveal]').forEach(node => {
          gsap.from(node, { y: 45, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 89%', once: true } });
        });
        gsap.fromTo('.atmosphere-scene img', { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.atmosphere-scene', start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
        gsap.from('.feeling-line', { opacity: 0.2, y: 24, stagger: 0.18, ease: 'none', scrollTrigger: { trigger: '.feeling-statement', start: 'top 78%', end: 'bottom 57%', scrub: 0.6 } });
        gsap.to('.feeling-warmth', { opacity: 1, ease: 'none', scrollTrigger: { trigger: '.feeling-scene', start: 'top 50%', end: 'bottom 50%', scrub: true } });
        return () => opening.kill();
      });

      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const story = element.querySelector<HTMLElement>('.ritual-stage');
        const panels = gsap.utils.toArray<HTMLElement>('.ritual-panel');
        if (!story || !panels.length) return;
        story.classList.add('is-scroll-story');
        gsap.set(panels, { autoAlpha: 0 });
        gsap.set(panels[0], { autoAlpha: 1 });
        const sequence = gsap.timeline({ scrollTrigger: { trigger: story, start: 'top top', end: () => `+=${window.innerHeight * 2.3}`, pin: true, scrub: 0.55, anticipatePin: 1, invalidateOnRefresh: true } });
        sequence.to('.ritual-progress span', { scaleX: 1, duration: 3, ease: 'none' }, 0);
        panels.slice(1).forEach((panel, index) => {
          // Change readable chapters atomically: scrubbed text crossfades can stop
          // midway and leave two paragraphs superimposed at rest.
          sequence.set(panels[index], { autoAlpha: 0 }, index + 0.8)
            .set(panel, { autoAlpha: 1 }, index + 0.8)
            .fromTo(panel.querySelector('.ritual-stage-copy'), { y: 26, opacity: 0.5 }, { y: 0, opacity: 1, duration: 0.35 }, index + 0.8)
            .fromTo(panel.querySelector('img'), { scale: 1.06 }, { scale: 1, duration: 0.5 }, index + 0.8);
        });
        return () => { story.classList.remove('is-scroll-story'); };
      });
    }, element);
    return () => { media.revert(); context.revert(); };
  }, []);

  function selectCreation(direction: number) { setCreation(index => (index + direction + creations.length) % creations.length); }

  return <div ref={root} className="home-experience">
    <section className="opening" aria-labelledby="opening-title">
      <HeroFilm />
      <div className="opening-shade" />
      <div className="opening-content">
        <p className="opening-prelude editorial-label">Brewly</p>
        <h1 id="opening-title" className="opening-title"><span className="opening-not">Not just</span><span className="mask-line"><span>Coffee.</span></span><span className="mask-line opening-italic"><span>A ritual.</span></span></h1>
        <div className="opening-support"><p>Coffee, crafted with care.</p><Link href="/menu" className="editorial-link light-link">Discover your ritual <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
      </div>
      {/* <div className="opening-edition" aria-hidden="true"><span>A DAILY PLEASURE</span><span>01 — THE OPENING RITUAL</span></div> */}
      {/* <div className="opening-foot"><a href="#different">A slower scroll <ArrowDown size={16} aria-hidden="true" /></a></div> */}
    </section>

    <section id="different" className="different-scene scene-pad">
      <div className="scene-index"><span>A different kind of coffee</span></div>
      <h2 className="different-title"><span className="mask-line"><span>Good coffee.</span></span><span className="mask-line"><span>A different</span></span><span className="mask-line"><span><em>kind of time.</em></span></span></h2>
      <figure className="different-photo"><div className="different-photo-media"><Image src="/images/pour.webp" alt="The care and precision of a warm milk pour" fill sizes="(max-width:767px) 70vw, 28vw" /></div></figure>
      <div className="different-notes" data-editorial-reveal><span className="editorial-cross" aria-hidden="true">✳</span><p>Slow down. Enjoy the aroma, the first sip and the conversation.</p><div><p>We’re shaping Brewly around that feeling. Thoughtful coffee. Warm hospitality. A little more room for the good things.</p><Link className="editorial-link" href="/about">The way we see it <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div>
    </section>

    <section className="ritual-scroll" aria-labelledby="ritual-heading">
      <div className="ritual-heading scene-pad"><p className="editorial-label">From bean to ritual</p><h2 id="ritual-heading">A little care.<br /><em>All the difference.</em></h2><p>From bean to your moment.</p></div>
      <div className="ritual-stage"><div className="ritual-progress" aria-hidden="true"><span /></div>
        {chapters.map((chapter, index) => <article key={chapter.label} className="ritual-panel">
          <div className={`ritual-stage-photo ${chapter.crop}`}><Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width:1023px) 100vw, 55vw" /><span className="chapter-numeral" aria-hidden="true">0{index + 1}</span></div>
          <div className="ritual-stage-copy"><p className="editorial-label">{chapter.detail}</p><h3>{chapter.title}</h3><p>{chapter.text}</p><span className="chapter-name">{chapter.label}</span><span className="chapter-pagination" aria-hidden="true">{String(index + 1).padStart(2, '0')} <span>/ 04</span></span></div>
        </article>)}
      </div>
      <details className="ritual-transcript"><summary>Read the ritual, at your own pace <ArrowDown size={15} aria-hidden="true" /></summary><div>{chapters.map(chapter => <article key={chapter.label}><p className="editorial-label">{chapter.detail}</p><h3>{chapter.title}</h3><p>{chapter.text}</p></article>)}</div></details>
    </section>

    <section className="creation-scene scene-pad" aria-labelledby="creation-title">
      <div className="scene-index"><span>The considered collection</span></div>
      <div className="creation-heading" data-editorial-reveal><h2 id="creation-title">Find your<br /><em>kind of good.</em></h2><p>Find a familiar favourite.</p></div>
      <div className="creation-showcase">
        <div className="creation-photo"><AnimatePresence mode="wait" initial={false}><motion.div key={current.image} className="creation-image-layer" initial={reduced ? false : { opacity: 0, x: 30, scale: 1.04 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, x: -25 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}><Image src={current.image} alt={current.alt} fill sizes="(max-width:767px) 100vw, 65vw" /></motion.div></AnimatePresence></div>
        <div className="creation-copy" aria-live="polite">
          <div className="creation-text-stage">
            {creations.map(item => <div className="creation-text-measure" aria-hidden="true" key={item.title}><p className="editorial-label">{item.category}</p><h3>{item.title}</h3><p className="creation-description">{item.description}</p><span className="creation-tasting">{item.note}</span></div>)}
            <AnimatePresence mode="wait" initial={false}><motion.div className="creation-text-active" key={current.title} initial={reduced ? false : { y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduced ? undefined : { y: -10, opacity: 0 }} transition={{ duration: 0.35 }}><p className="editorial-label">{current.category}</p><h3>{current.title}</h3><p className="creation-description">{current.description}</p><span className="creation-tasting">{current.note}</span></motion.div></AnimatePresence>
          </div>
          <div className="creation-controls"><motion.button whileHover={reduced ? undefined : { x: -3 }} whileTap={reduced ? undefined : { scale: 0.92 }} aria-label="Previous creation" onClick={() => selectCreation(-1)}><ArrowLeft aria-hidden="true" /></motion.button><span>0{creation + 1} <span>/ 03</span></span><motion.button whileHover={reduced ? undefined : { x: 3 }} whileTap={reduced ? undefined : { scale: 0.92 }} aria-label="Next creation" onClick={() => selectCreation(1)}><ArrowRight aria-hidden="true" /></motion.button></div>
          <Link href="/menu" className="editorial-link">Explore the full collection <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>      
    </section>

    <section className="atmosphere-scene" aria-labelledby="atmosphere-title"><div className="atmosphere-scene-image"><Image src="/images/brewly-atmosphere.jpg" alt="Two people sharing a conversation at a wooden cafe table" fill sizes="100vw" /></div><div className="atmosphere-veil" /><div className="atmosphere-scene-copy" data-editorial-reveal><p className="editorial-label">04 / An atmosphere study</p><h2 id="atmosphere-title">Somewhere<br /><em>you can just be.</em></h2><Link href="/gallery" className="editorial-link light-link">View the gallery <ArrowUpRight size={20} aria-hidden="true" /></Link></div></section>

    <section className="feeling-scene scene-pad"><div className="feeling-warmth" aria-hidden="true" /><p className="editorial-label">Coffee is a feeling</p><h2 className="feeling-statement"><span className="feeling-line">The world can wait.</span><span className="feeling-line"><em>This moment</em></span><span className="feeling-line">is yours.</span></h2><div className="feeling-note"><span aria-hidden="true">✳</span><p>Make time for the small things.</p></div></section>

    <section className="next-moment scene-pad"><p className="editorial-label">An invitation</p><div data-editorial-reveal><h2>Your next<br /><em>moment</em><br />begins here.</h2><div className="next-moment-note"><p>Come curious.<br />Leave a little more yourself.</p><Link href="/contact" className="invitation-arrow" aria-label="Begin your Brewly experience"><ArrowUpRight aria-hidden="true" /></Link></div></div><div className="next-moment-bottom"><Link href="/contact">Say hello to Brewly <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
  </div>;
}










