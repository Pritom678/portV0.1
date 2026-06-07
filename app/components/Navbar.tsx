"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const links = ["About", "Skills", "Projects", "Testimonials", "Contact"];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.4 }
    );
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background 0.4s ease, box-shadow 0.4s ease",
        background: scrolled ? "rgba(250,248,245,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 #E8E4DF" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#0F0F0F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                color: "#FAF8F5",
                fontSize: "11px",
                fontFamily: "var(--font-jetbrains), monospace",
                fontWeight: 500,
              }}
            >
              W
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontWeight: 600,
              fontSize: "18px",
              color: "#0F0F0F",
              letterSpacing: "-0.01em",
            }}
          >
            Pritom Das
          </span>
        </div>

        {/* Desktop links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
          }}
          className="hidden md:flex"
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="nav-link"
              style={{
                background: "none",
                border: "none",
                padding: "4px 0",
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "10px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#6B6B6B",
                cursor: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0F0F0F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <button
            onClick={() => scrollTo("Contact")}
            style={{
              background: "#0F0F0F",
              color: "#FAF8F5",
              border: "none",
              padding: "12px 24px",
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "none",
              transition: "background 0.3s ease, color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C8A96E";
              e.currentTarget.style.color = "#0F0F0F";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0F0F0F";
              e.currentTarget.style.color = "#FAF8F5";
            }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "none", padding: "4px" }}
          aria-label="Toggle menu"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px", width: "22px" }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  height: "1px",
                  background: "#0F0F0F",
                  transition: "transform 0.3s ease, opacity 0.3s ease",
                  transform:
                    menuOpen
                      ? i === 0 ? "rotate(45deg) translateY(6px)" : i === 2 ? "rotate(-45deg) translateY(-6px)" : "none"
                      : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        style={{
          maxHeight: menuOpen ? "400px" : "0",
          overflow: "hidden",
          transition: "max-height 0.5s ease",
          background: "rgba(250,248,245,0.98)",
          borderBottom: menuOpen ? "1px solid #E8E4DF" : "none",
        }}
      >
        <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                textAlign: "left",
                background: "none",
                border: "none",
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "28px",
                color: "#0F0F0F",
                cursor: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C8A96E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#0F0F0F")}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            style={{
              background: "#0F0F0F",
              color: "#FAF8F5",
              border: "none",
              padding: "14px",
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "none",
            }}
          >
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  );
}
