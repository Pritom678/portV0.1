"use client";
export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "GitHub", href: "https://github.com/pritom1722002" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pritom1722002?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  ];
  return (
    <footer style={{ backgroundColor:"#FAF8F5", borderTop:"1px solid #E8E4DF", padding:"40px 24px" }}>
      <div style={{ maxWidth:"1152px", margin:"0 auto", display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:24, height:24, borderRadius:"50%", background:"#0F0F0F", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span style={{ color:"#FAF8F5", fontSize:9, fontFamily:"var(--font-jetbrains),monospace" }}>W</span>
          </div>
          <span style={{ fontFamily:"var(--font-playfair),Georgia,serif", fontSize:15, color:"#0F0F0F" }}>Pritom Das</span>
        </div>
        <span style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:9, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(107,107,107,0.5)" }}>
          © {year} — Designed & Built with Next.js
        </span>
        <div style={{ display:"flex", gap:24 }}>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{ fontFamily:"var(--font-jetbrains),monospace", fontSize:9, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(107,107,107,0.6)", textDecoration:"none", transition:"color 0.2s", cursor:"none" }}
              onMouseEnter={e => (e.currentTarget.style.color="#0F0F0F")}
              onMouseLeave={e => (e.currentTarget.style.color="rgba(107,107,107,0.6)")}
            >{s.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
