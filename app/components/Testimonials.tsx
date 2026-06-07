"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { quote:"Working with this developer was exceptional. They delivered a pixel-perfect website ahead of schedule and the code quality was immaculate.", author:"Sarah Mitchell", role:"CEO, TechFlow",          initials:"SM" },
  { quote:"The 3D interactions they built for our product page increased conversion by 34%. Truly exceptional work that went beyond our expectations.", author:"James Patel",    role:"Product Lead, Prism",    initials:"JP" },
  { quote:"Responsive, thoughtful, and incredibly skilled. They translated a vague brief into a beautiful, functional website. I'd hire them again.", author:"Maria Costa",    role:"Founder, Studio Blanche", initials:"MC" },
  { quote:"Our dashboard redesign went smoothly because of their deep technical knowledge and eye for design. They bridged the gap perfectly.",        author:"David Chen",     role:"CTO, Luma Analytics",    initials:"DC" },
];

const techList = ["Next.js","React","Three.js","GSAP","TypeScript","Node.js","PostgreSQL","Tailwind CSS","Figma","GraphQL"];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ti-el", { opacity:0, y:28 }, { opacity:1, y:0, duration:0.8, stagger:0.12, ease:"power3.out", scrollTrigger:{ trigger:ref.current, start:"top 76%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="testimonials" ref={ref} style={{ backgroundColor:"#0F0F0F", padding:"100px 24px 120px", position:"relative", overflow:"hidden" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", opacity:0.35, zIndex:0 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M 1100 60 Q 930 300 1020 600 Q 1065 730 860 780" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="6 10" />
        <path d="M 80 700 Q 210 520 140 220 Q 105 70 310 20" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
      <div style={{ maxWidth:"1152px", margin:"0 auto", position:"relative", zIndex:1 }}>
        <div className="ti-el" style={{ display:"inline-flex", alignItems:"center", gap:"10px", background:"rgba(255,255,255,0.06)", color:"#FAF8F5", padding:"10px 22px", borderRadius:"8px", border:"1px solid rgba(255,255,255,0.1)", marginBottom:"56px" }}>
          <span style={{ fontFamily:"var(--font-jetbrains), monospace", fontSize:"10px", letterSpacing:"0.15em", color:"#C8A96E", textTransform:"uppercase" }}>04</span>
          <span style={{ fontFamily:"var(--font-playfair), Georgia, serif", fontSize:"22px", fontStyle:"italic", color:"#FAF8F5" }}>Testimonials</span>
        </div>

        <h2 className="ti-el" style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:"clamp(36px,5vw,56px)", lineHeight:1.15, color:"#FAF8F5", marginBottom:64 }}>
          What clients <em style={{ color:"#C8A96E", fontStyle:"italic" }}>say</em>
        </h2>

        {/* Cards grid */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:24 }} className="md:grid-cols-2">
          {testimonials.map((t, i) => (
            <div key={i} className="ti-el" style={{ padding:36, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", transition:"transform 0.3s ease, box-shadow 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow="0 16px 48px rgba(0,0,0,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform="none"; (e.currentTarget as HTMLElement).style.boxShadow="none"; }}
            >
              <div style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:48, lineHeight:1, color:"#C8A96E", marginBottom:20 }}>&quot;</div>
              <p style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:16, lineHeight:1.75, color:"rgba(250,248,245,0.75)", marginBottom:28, fontWeight:300 }}>{t.quote}</p>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:"50%", background:"#C8A96E", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:11, fontWeight:500, color:"#0F0F0F" }}>{t.initials}</span>
                </div>
                <div>
                  <div style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:14, color:"#FAF8F5", fontWeight:500 }}>{t.author}</div>
                  <div style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:9, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(255,255,255,0.35)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div style={{ marginTop:80, overflow:"hidden", borderTop:"1px solid rgba(255,255,255,0.08)", borderBottom:"1px solid rgba(255,255,255,0.08)", padding:"18px 0" }}>
          <div className="animate-marquee" style={{ display:"flex", whiteSpace:"nowrap" }}>
            {[...techList, ...techList].map((item, idx) => (
              <span key={idx} style={{ marginRight:32, fontFamily:"var(--font-jetbrains),monospace", fontSize:10, letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(255,255,255,0.22)" }}>
                {item} ✦
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
