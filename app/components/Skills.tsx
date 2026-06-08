"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "JavaScript / TypeScript",level: 90, category: "Frontend" },
  { name: "React & Next.js",        level: 88, category: "Frontend" },
  { name: "Node.js & Express",      level: 80, category: "Backend"  },
  { name: "Three.js & WebGL",       level: 72, category: "Creative" },
  { name: "PostgreSQL / MongoDB",   level: 75, category: "Backend"  },
  { name: "Squarespace & Wix",      level: 95, category: "CMS" },
  { name: "Figma",                  level: 90, category: "Design"   },
  { name: "Git & CI/CD",            level: 85, category: "Tooling"  },
  { name: "UI/UX Design",           level: 78, category: "Design"   },
];

const tools = ["React","Next.js","Tailwind CSS","MongoDB","Mongoose","Firebase","JWT Authentication","Node.js","Express.js","GSAP","Wix","Squarespace"];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".sk-el", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 76%" } });
      gsap.fromTo(".bar-fill", { scaleX: 0 }, { scaleX: 1, duration: 1.2, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".bar-container", start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ backgroundColor: "#F5F1EB", padding: "100px 24px 120px", position: "relative", overflow: "hidden" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M 1040 80 Q 900 300 970 560 Q 1010 700 820 760" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
        <path d="M 120 640 Q 280 500 220 220 Q 190 70 380 30" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
      <div style={{ maxWidth: "1152px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="sk-el" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#0F0F0F", color: "#FAF8F5", padding: "10px 22px", borderRadius: "8px", marginBottom: "56px" }}>
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.15em", color: "#C8A96E", textTransform: "uppercase" }}>02</span>
          <span style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "22px", fontStyle: "italic", color: "#FAF8F5" }}>Skills</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "80px" }} className="lg:grid-cols-2">
          {/* Left */}
          <div>
            <h2 className="sk-el" style={{ fontFamily: "var(--font-playfair),Georgia,serif", fontSize: "clamp(36px,5vw,56px)", lineHeight: 1.15, color: "#0F0F0F", marginBottom: "24px" }}>
              Tools & <em style={{ color: "#C8A96E", fontStyle: "italic" }}>Technologies</em>
            </h2>
            <p className="sk-el" style={{ fontFamily: "var(--font-dm-sans),sans-serif", fontSize: "16px", lineHeight: 1.75, color: "#6B6B6B", marginBottom: "40px" }}>
              A curated stack of technologies I reach for when building modern, production-ready web experiences.
            </p>
            <div className="sk-el" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {tools.map(t => (
                <span key={t} style={{ padding: "6px 12px", border: "1px solid #E8E4DF", fontFamily: "var(--font-jetbrains),monospace", fontSize: "11px", letterSpacing: "0.05em", color: "#6B6B6B", transition: "border-color 0.2s, color 0.2s", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#C8A96E"; (e.currentTarget as HTMLElement).style.color = "#C8A96E"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#E8E4DF"; (e.currentTarget as HTMLElement).style.color = "#6B6B6B"; }}
                >{t}</span>
              ))}
            </div>
          </div>

          {/* Bars */}
          <div className="bar-container sk-el" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {skills.map(s => (
              <div key={s.name}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontFamily: "var(--font-dm-sans),sans-serif", fontSize: "14px", color: "#0F0F0F", fontWeight: 500 }}>{s.name}</span>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(107,107,107,0.6)" }}>{s.category}</span>
                    <span style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: "11px", color: "#6B6B6B" }}>{s.level}%</span>
                  </div>
                </div>
                <div style={{ height: "1px", background: "#E8E4DF", width: "100%", overflow: "hidden" }}>
                  <div className="bar-fill" style={{ width: `${s.level}%`, height: "100%", background: s.level >= 85 ? "#0F0F0F" : "#C8A96E", transformOrigin: "left" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
