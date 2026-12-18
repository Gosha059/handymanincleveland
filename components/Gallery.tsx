"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const examples = [
  {
    name: "Cabinet hardware refresh",
    image: "kitchen",
    alt: "Oak kitchen cabinets with new brass handles",
    description: "New brass pulls bring out the warm grain of the oak. Adjusting the hinges evens out the gaps so the cabinet doors close neatly.",
  },
  {
    name: "Front door touch-up",
    image: "entry",
    alt: "Repainted forest green front door with brass fittings",
    description: "A fresh coat of forest green paint covers scuffs around the handle and lower panels. Clean brass hardware gives the entry a bright finishing touch.",
  },
  {
    name: "Garden bed edging",
    image: "yard",
    alt: "Freshly edged flower beds along a garden path",
    description: "A curved edge separates the lawn from the flower beds. Fresh mulch around the hydrangeas helps hold moisture and keeps the path tidy.",
  },
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const deck = useRef<HTMLElement>(null);
  const start = useRef<React.Touch | null>(null);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (reducedMotion.matches || document.hidden || deck.current?.matches(":hover, :focus-within")) return;
      setCurrent(index => (index + 1) % examples.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  function finishSwipe(event: React.TouchEvent<HTMLDivElement>) {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.clientX;
    const dy = touch.clientY - start.current.clientY;
    start.current = null;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy)) return;
    const step = dx > 0 ? -1 : 1;
    setCurrent(index => (index + examples.length + step) % examples.length);
  }
  return (
    <section id="projects" className="gallery section" aria-label="Project gallery" aria-roledescription="carousel">
      <div className="wrap">
        <h2>Project gallery</h2>
        <p>Illustrative examples of home and garden updates.</p>
        <figure ref={deck} className="project-showcase">
          <div className="deck" onTouchStart={event => { start.current = event.touches[0]; }}
            onTouchEnd={finishSwipe} onTouchCancel={() => { start.current = null; }}>
            {examples.map(({ name, image, alt }, index) => {
              const position = (index - current + examples.length) % examples.length;
              const target = position === 0 ? (index + 1) % examples.length : index;
              return (
                <button key={name} type="button" data-position={["front", "right", "left"][position]}
                  aria-label={"Show " + examples[target].name} onClick={() => setCurrent(target)}>
                  <Image src={"/images/" + image + ".webp"} alt={alt} draggable={false}
                    width={1024} height={504} sizes="(max-width: 760px) 82vw, (max-width: 1300px) 66vw, 900px" />
                </button>
              );
            })}
          </div>
          <figcaption>
            {examples.map(({ name, description }, index) => (
              <div key={name} aria-hidden={index !== current}>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
