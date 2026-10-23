'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(!media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !enabled || failed) return;
    let inView = false;
    const sync = () => {
      if (inView && !document.hidden && !paused) void element.play().catch(() => { /* Poster and play control remain available. */ });
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: 0.05 });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); element.pause(); };
  }, [enabled, paused, failed]);

  function toggle() {
    if (playing) setPaused(true);
    else {
      setPaused(false);
      void video.current?.play().catch(() => {});
    }
  }

  return <>
    <div className="opening-visual">
      <Image src="/images/coffee.jpg" alt="" fill priority sizes="100vw" />
      {enabled && !failed && <video ref={video} className="opening-film" data-ready={ready} src="/video/coffee-bean.mp4" muted loop playsInline autoPlay preload="metadata" poster="/images/coffee.jpg" aria-hidden="true" onLoadedData={() => setReady(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />}
    </div>
    {enabled && !failed && <button type="button" className="hero-film-toggle" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}<span>{playing ? 'Pause film' : 'Play film'}</span></button>}
  </>;
}
