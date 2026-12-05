"use client";
import { useEffect, useRef } from "react";
import mount from "@/vendor/moments/word-highlight/moment.js";
import * as lib from "@/vendor/moments/lib.js";
import "@/vendor/moments/word-highlight/moment.css";

export default function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const content = el.innerHTML;
    const moment = mount(el, {}, lib);
    el.dataset.momentMounted = "1";
    if (lib.reduced()) el.dataset.momentStill = "reduced";
    return () => {
      moment.destroy?.();
      el.innerHTML = content;
    };
  }, []);
  return (
    <h2 ref={ref} data-moment="word-highlight">
      GOOD FITS. NO RULES.
    </h2>
  );
}
