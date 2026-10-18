"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories, menu, type Category } from "@/data/content";

export default function MenuCollection() {
  const [category, setCategory] = useState<Category>("All");
  const [activeName, setActiveName] = useState(menu[0].name);
  const list = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const items = menu.filter(
    (item) => category === "All" || item.category === category,
  );
  const active = items.find((item) => item.name === activeName) ?? items[0];

  useEffect(() => {
    const rows = Array.from(
      list.current?.querySelectorAll<HTMLElement>("[data-menu-item]") ?? [],
    );
    // Select the row passing through the reading band, in either scroll direction.
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const name = (entered[0]?.target as HTMLElement | undefined)?.dataset
          .menuItem;
        if (name) setActiveName(name);
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: 0 },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [category]);

  return (
    <section className="catalogue-collection scene-pad">
      <div
        className="catalogue-tabs"
        role="group"
        aria-label="Filter menu by category"
      >
        {categories.map((item) => (
          <button
            key={item}
            aria-pressed={item === category}
            onClick={() => {
              setCategory(item);
              setActiveName(
                menu.find((drink) => item === "All" || drink.category === item)!
                  .name,
              );
            }}
          >
            <span>{item}</span>
            <small>
              {item === "All"
                ? menu.length
                : menu.filter((drink) => drink.category === item).length}
            </small>
            {item === category && (
              <motion.span
                className="category-underline"
                layoutId="category-line"
                transition={{ duration: reduced ? 0 : 0.4 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="catalogue-body">
        <div className="catalogue-visual" aria-label="Featured menu item">
          <div className="catalogue-photo">
            <AnimatePresence initial={false}>
              <motion.div
                key={active.name}
                className="creation-image-layer"
                initial={reduced ? false : { opacity: 0, y: 24, scale: 1.06 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width:767px) 90vw, 34vw"
                  style={{ objectPosition: active.imagePosition }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="catalogue-list" ref={list}>
          {items.map((item, index) => (
            <motion.article
              key={item.name}
              data-menu-item={item.name}
              data-active={item.name === active.name}
              layout={!reduced}
              className="catalogue-item"
              initial={false}
              animate={{ opacity: 1 }}
              onPointerEnter={() => setActiveName(item.name)}
              onFocusCapture={() => setActiveName(item.name)}
            >
              <span className="catalogue-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <span className="editorial-label">{item.category}</span>
                <h2>{item.name}</h2>
                {item.name === active.name && (
                  <motion.span
                    className="catalogue-reading-line"
                    layoutId="menu-reading-line"
                    transition={{
                      duration: reduced ? 0 : 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-hidden="true"
                  />
                )}
                <p>{item.description}</p>
                <small>{item.notes}</small>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
