"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "intro", label: "01 Intro" },
  { id: "scale", label: "02 The Scale" },
  { id: "fashion", label: "03 Fashion Avenue" },
  { id: "entertainment", label: "04 Entertainment" },
  { id: "events", label: "05 Events & Partnerships" },
];

export default function Navigation() {
  const [activeSegment, setActiveSegment] = useState("intro");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSegment(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-[100] mix-blend-difference">
      <ul className="flex flex-col gap-6 items-end">
        {sections.map(({ id, label }) => {
          const isActive = activeSegment === id;
          return (
            <li key={id}>
              <button
                onClick={() => handleClick(id)}
                className={`text-sm tracking-widest uppercase transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-4 ${
                  isActive
                    ? "text-white font-bold opacity-100 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                    : "text-white/30 hover:text-white/60"
                }`}
              >
                <span
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden whitespace-nowrap ${
                    isActive ? "max-w-[200px] opacity-100" : "max-w-0 opacity-0"
                  }`}
                >
                  {label.substring(3)}
                </span>
                <span className="font-serif italic text-lg">{label.substring(0, 2)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
