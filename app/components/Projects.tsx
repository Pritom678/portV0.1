"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const projects = [
  { num:"01", title:"E-Commerce Platform",     desc:"A full-stack e-commerce solution with real-time inventory, Stripe payments, and a custom CMS. Handles 10k+ monthly transactions.",    tags:["Next.js","PostgreSQL","Stripe","Tailwind"], year:"2024" },
  { num:"02", title:"SaaS Dashboard",           desc:"Analytics dashboard for a B2B SaaS product with real-time data visualization, team management, and role-based access control.",         tags:["React","Node.js","Chart.js","MongoDB"],    year:"2024" },
  { num:"03", title:"3D Product Configurator",  desc:"Interactive 3D product customization tool built with Three.js, allowing users to configure and preview products in real time.",         tags:["Three.js","React","GSAP","WebGL"],         year:"2023" },
  { num:"04", title:"Portfolio CMS",            desc:"A headless CMS-powered portfolio template for creatives, with markdown support, image optimization, and SEO built in.",                  tags:["Next.js","Contentful","TypeScript"],       year:"2023" },
  { num:"05", title:"Real-Time Chat App",       desc:"End-to-end encrypted messaging application with rooms, file sharing, and offline support via service workers.",                         tags:["Socket.io","React","Redis","Node.js"],     year:"2023" },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number|null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".proj-el", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 76%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={ref} style={{ backgroundColor: "#FAF8F5", padding: "100px 24px 120px", position: "relative", overflow: "hidden" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M 1100 80 Q 930 320 1040 620 Q 1095 760 880 785" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
        <path d="M 80 700 Q 220 520 150 210 Q 110 70 320 24" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
      <div style={{ maxWidth: "1152px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="proj-el" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#0F0F0F", color: "#FAF8F5", padding: "10px 22px", borderRadius: "8px", marginBottom: "56px" }}>
          <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "10px", letterSpacing: "0.15em", color: "#C8A96E", textTransform: "uppercase" }}>03</span>
          <span style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "22px", fontStyle: "italic", color: "#FAF8F5" }}>Projects</span>
        </div>

        <div className="proj-el" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 64 }}>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(36px,5vw,56px)", lineHeight: 1.15, color: "#0F0F0F" }}>
            Selected <em style={{ color: "#C8A96E", fontStyle: "italic" }}>Work</em>
          </h2>
          <p style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: 14, lineHeight: 1.7, color: "#6B6B6B", maxWidth: 260 }}>
            A selection of projects I&apos;ve designed and developed.
          </p>
        </div>

        {/* List */}
        <div>
          {projects.map((p,i) => (
            <article key={p.num} className="proj-el hover-lift" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{ border: "1px solid #E8E4DF", borderRadius: "24px", background: "rgba(255,255,255,0.78)", padding: "28px", marginBottom: "18px", boxShadow: hovered === i ? "0 18px 42px rgba(15,15,15,0.08)" : "0 10px 24px rgba(15,15,15,0.04)", transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease", cursor: "none" }}>
              <div style={{ display:"grid", gridTemplateColumns:"auto 1fr auto auto", gap:"24px", alignItems:"start" }} className="hidden md:grid">
                <span style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:11, color:"rgba(107,107,107,0.4)", paddingTop:4 }}>{p.num}</span>
                <div>
                  <h3 style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:28, fontWeight:600, color: hovered===i ? "#C8A96E" : "#0F0F0F", marginBottom:10, transition:"color 0.3s" }}>{p.title}</h3>
                  <p style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:14, lineHeight:1.7, color:"#6B6B6B" }}>{p.desc}</p>
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, paddingTop:4, maxWidth:200 }}>
                  {p.tags.map(t => <span key={t} style={{ padding:"4px 10px", border:"1px solid #E8E4DF", fontFamily:"var(--font-jetbrains),monospace", fontSize:10, color:"#6B6B6B" }}>{t}</span>)}
                </div>
                <div style={{ display:"flex", gap:12, alignItems:"center", paddingTop:4 }}>
                  <span style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:11, color:"rgba(107,107,107,0.5)" }}>{p.year}</span>
                  <span style={{ fontSize:18, color: hovered===i ? "#C8A96E" : "rgba(107,107,107,0.3)", transition:"all 0.3s", transform: hovered===i ? "translate(3px,-3px)" : "none" }}>↗</span>
                </div>
              </div>
              {/* Mobile layout */}
              <div className="md:hidden">
                <h3 style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:22, fontWeight:600, color:"#0F0F0F", marginBottom:8 }}>{p.title}</h3>
                <p style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:13, lineHeight:1.7, color:"#6B6B6B", marginBottom:12 }}>{p.desc}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {p.tags.map(t => <span key={t} style={{ padding:"3px 8px", border:"1px solid #E8E4DF", fontFamily:"var(--font-jetbrains),monospace", fontSize:9, color:"#6B6B6B" }}>{t}</span>)}
                </div>
              </div>
            </article>
          ))}
          <div style={{ height: 1, background: "#E8E4DF" }} />
        </div>
      </div>
    </section>
  );
}
