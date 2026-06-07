"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle"|"sending"|"sent">("idle");
  const [form, setForm] = useState({ name:"", email:"", message:"" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".co-el", { opacity:0, y:28 }, { opacity:1, y:0, duration:0.8, stagger:0.12, ease:"power3.out", scrollTrigger:{ trigger:ref.current, start:"top 76%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 1400));
    setStatus("sent");
  };

  const inputStyle: React.CSSProperties = {
    width:"100%", padding:"16px 0", background:"transparent",
    border:"none", borderBottom:"1px solid #E8E4DF",
    fontFamily:"var(--font-dm-sans),sans-serif", fontSize:15, color:"#0F0F0F",
    outline:"none", transition:"border-color 0.2s ease",
  };

  const links = [
    { label:"LinkedIn", val:"linkedin.com/in/pritom1722002", href:"https://www.linkedin.com/in/pritom1722002?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
    { label:"GitHub",   val:"github.com/pritom1722002",      href:"https://github.com/pritom1722002" },
  ];

  return (
    <section id="contact" ref={ref} style={{ backgroundColor:"#FAF8F5", padding:"100px 24px 120px", position:"relative", overflow:"hidden" }}>
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:0 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M 1080 90 Q 950 310 1025 610 Q 1065 745 860 780" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
        <path d="M 110 680 Q 240 510 180 210 Q 150 65 360 25" stroke="#E8E4DF" strokeWidth="1.5" strokeDasharray="6 10" />
      </svg>
      <div style={{ maxWidth:"1152px", margin:"0 auto", position:"relative", zIndex:1 }}>
        <div className="co-el" style={{ display:"inline-flex", alignItems:"center", gap:"10px", background:"#0F0F0F", color:"#FAF8F5", padding:"10px 22px", borderRadius:"8px", marginBottom:"56px" }}>
          <span style={{ fontFamily:"var(--font-jetbrains), monospace", fontSize:"10px", letterSpacing:"0.15em", color:"#C8A96E", textTransform:"uppercase" }}>05</span>
          <span style={{ fontFamily:"var(--font-playfair), Georgia, serif", fontSize:"22px", fontStyle:"italic", color:"#FAF8F5" }}>Contact</span>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:80 }} className="lg:grid-cols-2">
          {/* Left */}
          <div>
            <h2 className="co-el" style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:"clamp(36px,5vw,56px)", lineHeight:1.15, color:"#0F0F0F", marginBottom:24 }}>
              Let&apos;s work <em style={{ color:"#C8A96E", fontStyle:"italic" }}>together</em>
            </h2>
            <p className="co-el" style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:16, lineHeight:1.75, color:"#6B6B6B", marginBottom:48, maxWidth:340 }}>
              Have a project in mind? Drop me a message and I&apos;ll get back to you within 24 hours.
            </p>
            <div className="co-el" style={{ display:"flex", flexDirection:"column", gap:24 }}>
              {links.map(({ label, val, href }) => (
                <div key={label}>
                  <div style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:9, letterSpacing:"0.15em", textTransform:"uppercase", color:"rgba(107,107,107,0.5)", marginBottom:4 }}>{label}</div>
                  <a href={href} style={{ fontFamily:"var(--font-dm-sans),sans-serif", fontSize:15, color:"#0F0F0F", textDecoration:"none", transition:"color 0.2s ease", cursor:"none" }}
                    onMouseEnter={e => (e.currentTarget.style.color="#C8A96E")}
                    onMouseLeave={e => (e.currentTarget.style.color="#0F0F0F")}
                  >{val}</a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="co-el" style={{ border: "1px solid #E8E4DF", background: "rgba(255,255,255,0.78)", borderRadius: "24px", padding: "28px", boxShadow: "0 16px 40px rgba(15,15,15,0.06)" }}>
            {status === "sent" ? (
              <div style={{ display:"flex", flexDirection:"column", gap:16, paddingTop:32 }}>
                <div style={{ width:48, height:48, borderRadius:"50%", background:"#4A7C59", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ color:"white", fontSize:20 }}>✓</span>
                </div>
                <h3 style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:32, color:"#0F0F0F" }}>Message sent!</h3>
                <p style={{ fontFamily:"var(--font-dm-sans),sans-serif", color:"#6B6B6B" }}>Thank you for reaching out. I&apos;ll be in touch soon.</p>
                <button onClick={() => { setStatus("idle"); setForm({ name:"", email:"", message:"" }); }}
                  style={{ background:"none", border:"none", fontFamily:"var(--font-jetbrains),monospace", fontSize:10, letterSpacing:"0.12em", textTransform:"uppercase", color:"#6B6B6B", cursor:"none", padding:0, marginTop:8, transition:"color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color="#0F0F0F")}
                  onMouseLeave={e => (e.currentTarget.style.color="#6B6B6B")}
                >Send another message →</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:32 }}>
                <input type="text" placeholder="Your Name" required value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderBottomColor="#0F0F0F")}
                  onBlur={e => (e.currentTarget.style.borderBottomColor="#E8E4DF")}
                />
                <input type="email" placeholder="Email Address" required value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderBottomColor="#0F0F0F")}
                  onBlur={e => (e.currentTarget.style.borderBottomColor="#E8E4DF")}
                />
                <textarea placeholder="Tell me about your project..." required rows={5} value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize:"none" }}
                  onFocus={e => (e.currentTarget.style.borderBottomColor="#0F0F0F")}
                  onBlur={e => (e.currentTarget.style.borderBottomColor="#E8E4DF")}
                />
                <button type="submit" disabled={status==="sending"}
                  style={{ alignSelf:"flex-start", padding:"16px 40px", background:"#0F0F0F", color:"#FAF8F5", border:"none", fontFamily:"var(--font-jetbrains),monospace", fontSize:10, letterSpacing:"0.15em", textTransform:"uppercase", cursor:"none", transition:"background 0.3s, color 0.3s", opacity: status==="sending" ? 0.6 : 1 }}
                  onMouseEnter={e => { if(status!=="sending"){ (e.currentTarget as HTMLElement).style.background="#C8A96E"; (e.currentTarget as HTMLElement).style.color="#0F0F0F"; }}}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background="#0F0F0F"; (e.currentTarget as HTMLElement).style.color="#FAF8F5"; }}
                >
                  {status==="sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
