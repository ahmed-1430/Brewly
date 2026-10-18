'use client';

import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { photographs } from '@/data/content';

function LightboxPhoto({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <>
    {!loaded && <p className="lightbox-loading" role="status">{failed ? 'This photograph could not be loaded. Please try another frame.' : 'Loading photograph…'}</p>}
    <Image src={src} alt={alt} fill sizes="95vw" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} style={{ opacity: loaded ? 1 : 0 }} />
  </>;
}

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const lastSelected = useRef(0);
  const open = selected !== null;

  useEffect(() => {
    if (!open) {
      if (dialog.current?.open) {
        dialog.current.close();
        triggers.current[lastSelected.current]?.focus();
      }
      return;
    }
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  function move(direction: number) {
    setSelected(current => current === null ? null : (current + direction + photographs.length) % photographs.length);
  }

  const active = photographs[selected ?? 0];
  return <section className="section gallery-section">    
    <div className="editorial-grid">
      {photographs.map((photo, index) => <figure key={photo.src} className={`gallery-frame frame-${index}`} data-page-image>
        <button ref={element => { triggers.current[index] = element; }} className="gallery-feature" onClick={() => { lastSelected.current = index; setSelected(index); }} aria-label={`Open photograph: ${photo.title}`}>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width:768px) 100vw, 55vw" />
          <span>0{index + 1} — {photo.title} <ArrowUpRight aria-hidden="true" /></span>
        </button>        
      </figure>)}
    </div>
    <dialog ref={dialog} className="lightbox" onCancel={() => setSelected(null)} onClose={() => setSelected(null)} aria-label={active.title} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }} onKeyDown={event => { if(event.key === 'ArrowLeft') move(-1); if(event.key === 'ArrowRight') move(1); }}>
      <button className="lightbox-close" aria-label="Close photograph" onClick={() => setSelected(null)}><X /></button>
      <div className="lightbox-image"><LightboxPhoto key={active.src} src={active.src} alt={active.alt} /></div>
      <div className="lightbox-controls"><button onClick={() => move(-1)} aria-label="Previous photograph"><ChevronLeft /></button><p aria-live="polite">{(selected ?? 0) + 1} / {photographs.length} · {active.title} · {active.credit}</p><button onClick={() => move(1)} aria-label="Next photograph"><ChevronRight /></button></div>
    </dialog>
  </section>;
}






