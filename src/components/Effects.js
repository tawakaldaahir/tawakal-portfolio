"use client";

import { useEffect, useRef } from "react";

export default function Effects() {
  const ring = useRef(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = document.documentElement;

    let io;
    if (!reduce) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll("main > section:not(#home)").forEach((el) => {
        el.classList.add("reveal");
        io.observe(el);
      });
    }
    if (!fine || reduce) return () => io?.disconnect();

    let lastCard = null;
    let lastMag = null;

    const move = (e) => {
      root.style.setProperty("--cx", e.clientX + "px");
      root.style.setProperty("--cy", e.clientY + "px");
      root.classList.add("pointer-on");
      if (ring.current) {
        ring.current.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`;
        ring.current.classList.toggle("big", !!e.target.closest("a, button"));
      }

      const card = e.target.closest(".card");
      if (lastCard && lastCard !== card) {
        lastCard.style.setProperty("--rx", "0deg");
        lastCard.style.setProperty("--ry", "0deg");
      }
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.setProperty("--rx", (0.5 - y) * 8 + "deg");
        card.style.setProperty("--ry", (x - 0.5) * 8 + "deg");
      }
      lastCard = card;

      const mag = e.target.closest("[data-magnetic]");
      if (lastMag && lastMag !== mag) lastMag.style.transform = "";
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mag.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
      }
      lastMag = mag;
    };
    const leave = () => root.classList.remove("pointer-on");

    document.addEventListener("pointermove", move);
    root.addEventListener("mouseleave", leave);
    return () => {
      io?.disconnect();
      document.removeEventListener("pointermove", move);
      root.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div className="page-spot" aria-hidden="true" />
    </>
  );
}
