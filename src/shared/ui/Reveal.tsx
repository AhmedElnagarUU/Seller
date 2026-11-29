"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
};

const HIDDEN_CLASSES = ["translate-y-6", "opacity-0"];

// Fades its content in when it scrolls into view. Content already on screen, browsers without
// IntersectionObserver and visitors who prefer reduced motion see it at once. Without JavaScript it is always visible.
export function Reveal({ children }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.classList.add(...HIDDEN_CLASSES);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        element.classList.remove(...HIDDEN_CLASSES);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className="transition-[opacity,translate] duration-700 ease-out">
      {children}
    </div>
  );
}
