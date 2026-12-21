"use client";
import { useSyncExternalStore } from "react";

let current = "en";
const listeners = new Set();

function read() {
  try { return localStorage.getItem("lang") === "so" ? "so" : "en"; } catch { return current; }
}
function subscribe(fn) {
  listeners.add(fn);
  document.documentElement.lang = read();
  return () => listeners.delete(fn);
}
function setLang(next) {
  current = next;
  try { localStorage.setItem("lang", next); } catch {}
  document.documentElement.lang = next;
  listeners.forEach((fn) => fn());
}
export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => "en");
  return { lang, setLang };
}
