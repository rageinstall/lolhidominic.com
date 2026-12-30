"use client";

import { useEffect, useState } from "react";

type Phase = "visible" | "leaving" | "done";

export default function LoadingScreen() {
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    const seen = sessionStorage.getItem("introSeen");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduceMotion) {
      setPhase("done");
      return;
    }

    sessionStorage.setItem("introSeen", "1");
    const leave = setTimeout(() => setPhase("leaving"), 850);
    const done = setTimeout(() => setPhase("done"), 1600);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <>
      <noscript>
        <style>{".intro-overlay{display:none!important}"}</style>
      </noscript>
      <div className={`intro-overlay ${phase === "leaving" ? "intro-leaving" : ""}`} aria-hidden="true">
        <div className="intro-panel intro-panel-top" />
        <div className="intro-panel intro-panel-bottom" />
        <div className="intro-word">
          <span>hi, i’m</span>
          <span className="text-blue">dominic.</span>
        </div>
      </div>
    </>
  );
}
