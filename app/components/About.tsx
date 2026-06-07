"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
 
const S: Record<string, React.CSSProperties> = {
  section: {
    background: "linear-gradient(180deg, #FAF8F5 0%, #F5F1EB 100%)",
    padding: "100px 24px 120px",
    position: "relative",
    overflow: "hidden",
  },
  svgBg: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: 0,
  },
  inner: {
    maxWidth: "1152px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  // Heading row — like the image's "About me" pill label
  headingRow: {
    marginBottom: "56px",
  },
  tagPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "#0F0F0F",
    color: "#FAF8F5",
    padding: "10px 22px",
    borderRadius: "8px",
  },
  tagNum: {
    fontFamily: "var(--font-jetbrains), monospace",
    fontSize: "10px",
    letterSpacing: "0.15em",
    color: "#C8A96E",
    textTransform: "uppercase" as const,
  },
  tagText: {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontSize: "22px",
    fontStyle: "italic",
    color: "#FAF8F5",
    letterSpacing: "0.01em",
  },
  // Two-column grid
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "72px",
    alignItems: "center",
  },
  // Text side
  h2: {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontSize: "clamp(32px, 4.5vw, 52px)",
    lineHeight: 1.15,
    color: "#0F0F0F",
    marginBottom: "24px",
  },
  accent: { color: "#C8A96E", fontStyle: "italic" },
  body: {
    fontFamily: "var(--font-dm-sans), sans-serif",
    fontSize: "17px",
    lineHeight: 1.75,
    color: "#6B6B6B",
    marginBottom: "20px",
  },
  // Divider line between paragraphs
  divider: {
    width: "40px",
    height: "2px",
    background: "#C8A96E",
    margin: "28px 0",
    borderRadius: "2px",
  },
  // Traits grid
  traits: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginBottom: "40px",
  },
  trait: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 14px",
    background: "#F0ECE6",
    borderRadius: "8px",
    border: "1px solid #E8E4DF",
  },
  traitDot: {
    width: 5,
    height: 5,
    borderRadius: "50%",
    background: "#C8A96E",
    flexShrink: 0,
  },
  traitLabel: {
    fontFamily: "var(--font-dm-sans), sans-serif",
    fontSize: "13px",
    color: "#0F0F0F",
    letterSpacing: "0.02em",
  },
  // Photo side
  photoCol: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "20px",
  },
  imgWrap: {
    position: "relative" as const,
    width: "100%",
    maxWidth: "380px",
    aspectRatio: "4/5",
    background: "#F0ECE6",
    overflow: "hidden",
    borderRadius: "28px",
    border: "1px solid #E8E4DF",
    boxShadow: "0 20px 50px rgba(15,15,15,0.10)",
  },
  // Stats row below photo (horizontal, like image's contact row)
  statsRow: {
    display: "flex",
    gap: "16px",
    width: "100%",
    maxWidth: "380px",
  },
  statCard: {
    flex: 1,
    padding: "16px 18px",
    background: "#fff",
    border: "1px solid #E8E4DF",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
  },
  statNum: {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontSize: "28px",
    fontWeight: 600,
    color: "#0F0F0F",
    lineHeight: 1,
    marginBottom: "4px",
  },
  statLabel: {
    fontFamily: "var(--font-jetbrains), monospace",
    fontSize: "9px",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "#6B6B6B",
  },
};
 
export default function About() {
  const ref = useRef<HTMLElement>(null);
 
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-el",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 76%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
 
  return (
    <section id="about" ref={ref} style={S.section}>
      {/* Decorative SVG curves — like the image's thin line accents */}
      <svg style={S.svgBg} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <path
          d="M 1100 50 Q 950 300 1050 600 Q 1100 750 900 780"
          stroke="#E8E4DF"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <path
          d="M 80 700 Q 200 500 120 200 Q 80 50 300 20"
          stroke="#E8E4DF"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <circle cx="1120" cy="160" r="60" stroke="#E8E4DF" strokeWidth="1" fill="none" />
        <circle cx="60" cy="640" r="40" stroke="#E8E4DF" strokeWidth="1" fill="none" />
      </svg>
 
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={S.inner}>
        {/* Heading — styled like the image's "About me" pill */}
        <div className="about-el" style={S.headingRow}>
          <div style={S.tagPill}>
            <span style={S.tagNum}>01</span>
            <span style={S.tagText}>About me</span>
          </div>
        </div>
 
        {/* Two-column grid */}
        <div style={S.grid} className="about-grid">
          {/* LEFT — Text */}
          <div>
            <h2 className="about-el" style={S.h2}>
              Passionate about{" "}
              <em style={S.accent}>crafting</em> the web.
            </h2>
 
            <p className="about-el" style={S.body}>
              I&apos;m Pritom Das, a web developer focused on custom-coded
              websites and CMS-based solutions. I create fast, responsive, and
              visually polished experiences for brands, startups, and businesses.
            </p>
 
            <div className="about-el" style={S.divider} />
 
            <p className="about-el" style={{ ...S.body, marginBottom: "32px" }}>
              My approach blends clean development with practical business goals
              — whether I&apos;m building with React, Next.js, Node.js, Firebase,
              MongoDB, or CMS platforms like Wix and Squarespace.
            </p>
 
            <div className="about-el" style={S.traits}>
              {["Clean Code", "Performance", "Accessibility", "Pixel Perfect"].map((v) => (
                <div key={v} style={S.trait}>
                  <div style={S.traitDot} />
                  <span style={S.traitLabel}>{v}</span>
                </div>
              ))}
            </div>
 
            <a
              className="about-el"
              href="/resume.pdf"
              style={{
                display: "inline-block",
                padding: "13px 28px",
                border: "1px solid #0F0F0F",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#0F0F0F",
                textDecoration: "none",
                borderRadius: "4px",
                transition: "background 0.3s, color 0.3s",
                cursor: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#0F0F0F";
                (e.currentTarget as HTMLElement).style.color = "#FAF8F5";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "#0F0F0F";
              }}
            >
              Download CV
            </a>
          </div>
 
          {/* RIGHT — Photo + stats */}
          <div className="about-el" style={S.photoCol}>
            {/* Photo */}
            <div style={{ position: "relative", width: "100%", maxWidth: "380px" }}>
              <div style={S.imgWrap}>
                <Image
                  src="/pritom-profile.jpg"
                  alt="Pritom Das"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
                {/* Gold accent square — top right */}
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    right: 14,
                    width: 52,
                    height: 52,
                    borderRadius: "16px",
                    background: "linear-gradient(135deg, #C8A96E, #E2D2AD)",
                    opacity: 0.9,
                    boxShadow: "0 10px 24px rgba(200,169,110,0.3)",
                  }}
                />
                {/* Dark accent square — bottom left */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    left: 14,
                    width: 30,
                    height: 30,
                    borderRadius: "9px",
                    background: "rgba(15,15,15,0.88)",
                  }}
                />
              </div>
            </div>
 
            {/* Stats row below the photo — like the image's contact/info row */}
            <div style={S.statsRow}>
              <div style={S.statCard}>
                <div style={S.statNum}>3+</div>
                <div style={S.statLabel}>Years Exp.</div>
              </div>
              <div style={S.statCard}>
                <div style={S.statNum}>40+</div>
                <div style={S.statLabel}>Projects</div>
              </div>
              <div style={S.statCard}>
                <div style={S.statNum}>100%</div>
                <div style={S.statLabel}>Dedication</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}