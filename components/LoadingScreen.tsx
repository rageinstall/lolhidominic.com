"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [leaving, setLeaving] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-pending")) {
      setMounted(false);
      return;
    }
    const leave = setTimeout(() => setLeaving(true), 2500);
    const cleanup = setTimeout(() => {
      html.classList.remove("intro-pending");
      setMounted(false);
    }, 3500);
    return () => {
      clearTimeout(leave);
      clearTimeout(cleanup);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className={`intro-overlay ${leaving ? "intro-leaving" : ""}`} aria-hidden="true">
      <div className="intro-panel intro-panel-top" />
      <div className="intro-panel intro-panel-bottom" />
      <div className="intro-word">
        <span>hi, i’m</span>
        <span className="text-blue">dominic.</span>
      </div>
    </div>
  );
}
