"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a href="#home" aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 rounded-full bg-button p-3 text-on-button shadow-lg transition ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      <ArrowUp size={20} />
    </a>
  );
}
