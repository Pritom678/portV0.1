"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import dynamic from "next/dynamic";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), { ssr: false });

export default function Hero() {
  const tagRef    = useRef<HTMLSpanElement>(null);
  const word1Ref  = useRef<HTMLSpanElement>(null);
  const word2Ref  = useRef<HTMLSpanElement>(null);
  const word3Ref  = useRef<HTMLSpanElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);
  const ctaRef    = useRef<HTMLDivElement>(null);
  const lineRef   = useRef<HTMLDivElement>(null);
  const statsRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = [word1Ref.current, word2Ref.current, word3Ref.current];
    const tl = gsap.timeline({ delay: 0.6 });
    tl.fromTo(tagRef.current,  { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
      .fromTo(words, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.13, ease: "power4.out" }, "-=0.2")
      .fromTo(subRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.3")
      .fromTo(ctaRef.current,  { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .fromTo(lineRef.current, { scaleX: 0 },         { scaleX: 1, duration: 1.2, ease: "power3.inOut" },      "-=0.4")
      .fromTo(statsRef.current,{ opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.8");
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const wordStyle: React.CSSProperties = {
    display: "block",
    opacity: 0,
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontWeight: 600,
    lineHeight: 1.0,
    color: "#0F0F0F",
  };

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#FAF8F5",
      }}
    >
      <ThreeBackground />

      {/* Decorative vertical lines */}
      <div style={{ position: "absolute", top: 0, left: 64, width: 1, height: "100%", background: "#E8E4DF", opacity: 0.4 }} />
      <div style={{ position: "absolute", top: 0, right: 64, width: 1, height: "100%", background: "#E8E4DF", opacity: 0.4 }} className="hidden lg:block" />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "112px 24px 80px",
          width: "100%",
        }}
      >
        {/* Tag */}
        <span
          ref={tagRef}
          style={{
            opacity: 0,
            fontFamily: "var(--font-jetbrains), monospace",
            fontSize: "10px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#6B6B6B",
          }}
        >
          ✦ Web Developer | Custom-coded & CMS websites
        </span>

        {/* Heading */}
        <div style={{ marginTop: "24px" }}>
          <span ref={word1Ref} style={wordStyle} className="text-6xl md:text-8xl lg:text-9xl">Crafting</span>
          <span ref={word2Ref} style={{ ...wordStyle, color: "#C8A96E", fontStyle: "italic" }} className="text-6xl md:text-8xl lg:text-9xl">
            Digital
          </span>
          <span ref={word3Ref} style={wordStyle} className="text-6xl md:text-8xl lg:text-9xl">Experiences</span>
        </div>

        {/* Subtitle */}
        <p
          ref={subRef}
          style={{
            opacity: 0,
            marginTop: "32px",
            fontSize: "18px",
            lineHeight: 1.7,
            color: "#6B6B6B",
            maxWidth: "480px",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          I&apos;m Pritom Das — a web developer building modern, responsive websites and CMS-based experiences with clean code, speed, and thoughtful design.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            marginTop: "40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => scrollTo("projects")}
            style={{
              padding: "16px 32px",
              background: "#0F0F0F",
              color: "#FAF8F5",
              border: "none",
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "none",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#C8A96E"; e.currentTarget.style.color = "#0F0F0F"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#0F0F0F"; e.currentTarget.style.color = "#FAF8F5"; }}
          >
            View Work
          </button>
          <button
            onClick={() => scrollTo("contact")}
            style={{
              padding: "16px 32px",
              background: "transparent",
              color: "#0F0F0F",
              border: "1px solid #E8E4DF",
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "none",
              transition: "border-color 0.3s ease, color 0.3s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8A96E"; e.currentTarget.style.color = "#C8A96E"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E8E4DF"; e.currentTarget.style.color = "#0F0F0F"; }}
          >
            Get in Touch
          </button>
        </div>

        {/* Scroll hint */}
        <div style={{ marginTop: "80px", display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            ref={lineRef}
            style={{ width: 80, height: 1, background: "#E8E4DF", transformOrigin: "left" }}
          />
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(107,107,107,0.6)" }}>
            Scroll to explore
          </span>
        </div>

        {/* Stats — right side */}
        <div
          ref={statsRef}
          style={{ opacity: 0 }}
          className="absolute bottom-12 right-6 hidden lg:flex flex-col gap-6"
        >
          {[{ num: "3+", label: "Years Experience" }, { num: "40+", label: "Projects Delivered" }, { num: "20+", label: "Happy Clients" }].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "30px", fontWeight: 600, color: "#0F0F0F" }}>{num}</div>
              <div style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(107,107,107,0.7)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
