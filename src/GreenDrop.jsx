import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500&display=swap');
  :root {
    --forest: #1B5E20; --leaf: #2E7D32; --mid: #388E3C; --light: #66BB6A;
    --pale: #C8E6C9; --mist: #F1F8E9; --cream: #FAFAF7; --dark: #0D1F0F;
  }
  * { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior:smooth; }
  .gd { font-family:'DM Sans',sans-serif; background:var(--cream); color:var(--dark); overflow-x:hidden; }

  /* NAV */
  .gd-nav { position:fixed; top:0; left:0; right:0; z-index:100; display:flex; align-items:center; justify-content:space-between; padding:20px 48px; background:rgba(250,250,247,0.92); backdrop-filter:blur(12px); border-bottom:1px solid rgba(27,94,32,0.08); }
  .gd-nav-logo { display:flex; align-items:center; gap:10px; text-decoration:none; }
  .gd-nav-brand { font-family:'Playfair Display',serif; font-size:22px; font-weight:700; color:var(--forest); }
  .gd-nav-brand span { font-weight:400; color:var(--mid); }
  .gd-nav-links { display:flex; gap:36px; list-style:none; }
  .gd-nav-links a { text-decoration:none; font-size:14px; color:var(--forest); letter-spacing:0.02em; transition:opacity .2s; }
  .gd-nav-links a:hover { opacity:.6; }
  .gd-nav-cta { background:var(--forest)!important; color:white!important; padding:10px 22px; border-radius:100px; font-weight:500!important; }
  .gd-nav-cta:hover { background:var(--leaf)!important; opacity:1!important; }

  /* HERO */
  .gd-hero { min-height:100vh; display:grid; grid-template-columns:1fr 1fr; padding-top:80px; overflow:hidden; }
  .gd-hero-left { display:flex; flex-direction:column; justify-content:center; padding:80px 48px 80px 80px; }
  .gd-eyebrow { font-size:11px; font-weight:500; letter-spacing:0.18em; color:var(--mid); text-transform:uppercase; margin-bottom:24px; display:flex; align-items:center; gap:10px; }
  .gd-eyebrow::before { content:''; display:block; width:28px; height:1px; background:var(--mid); }
  .gd-h1 { font-family:'Playfair Display',serif; font-size:clamp(48px,5vw,76px); font-weight:900; line-height:1.05; margin-bottom:28px; }
  .gd-h1 em { font-style:italic; color:var(--leaf); }
  .gd-hero-sub { font-size:17px; line-height:1.7; color:#4a5a4b; max-width:420px; margin-bottom:48px; }
  .gd-hero-actions { display:flex; gap:16px; align-items:center; }
  .gd-hero-right { position:relative; background:var(--forest); display:flex; align-items:center; justify-content:center; overflow:hidden; }
  .gd-hero-right::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 30% 60%,#2E7D32 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,#1B5E20 0%,transparent 50%); }
  .gd-plant-svg { position:relative; z-index:1; width:340px; height:420px; animation:gdFloat 4s ease-in-out infinite; }
  .gd-stats { position:absolute; bottom:0; left:0; right:0; display:flex; background:rgba(0,0,0,.2); backdrop-filter:blur(8px); }
  .gd-stat { flex:1; padding:20px 24px; border-right:1px solid rgba(255,255,255,.1); text-align:center; }
  .gd-stat:last-child { border-right:none; }
  .gd-stat-num { font-family:'Playfair Display',serif; font-size:28px; font-weight:700; color:white; }
  .gd-stat-lbl { font-size:11px; color:var(--pale); letter-spacing:.08em; margin-top:2px; }

  /* BUTTONS */
  .btn-p { background:var(--forest); color:white; padding:16px 36px; border-radius:100px; font-size:15px; font-weight:500; text-decoration:none; border:none; cursor:pointer; transition:transform .2s,background .2s; letter-spacing:.02em; display:inline-block; font-family:'DM Sans',sans-serif; }
  .btn-p:hover { background:var(--leaf); transform:translateY(-2px); }
  .btn-g { color:var(--forest); font-size:14px; font-weight:500; text-decoration:none; display:flex; align-items:center; gap:8px; background:none; border:none; cursor:pointer; transition:gap .2s; font-family:'DM Sans',sans-serif; }
  .btn-g:hover { gap:12px; }
  .btn-w { background:white; color:var(--forest); padding:16px 40px; border-radius:100px; font-size:15px; font-weight:500; text-decoration:none; border:none; cursor:pointer; transition:transform .2s; font-family:'DM Sans',sans-serif; }
  .btn-w:hover { transform:translateY(-2px); }
  .btn-ow { background:transparent; border:1.5px solid rgba(255,255,255,.4); color:white; padding:16px 40px; border-radius:100px; font-size:15px; font-weight:500; text-decoration:none; cursor:pointer; font-family:'DM Sans',sans-serif; transition:border-color .2s; }
  .btn-ow:hover { border-color:white; }

  /* STORY */
  .gd-story { padding:120px 80px; display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; }
  .gd-story-vis { display:flex; gap:12px; justify-content:center; }
  .gd-step { display:flex; flex-direction:column; align-items:center; gap:10px; flex:1; }
  .gd-step-icon { width:72px; height:72px; border-radius:20px; display:flex; align-items:center; justify-content:center; }
  .gd-step-lbl { font-size:12px; font-weight:500; color:var(--forest); text-transform:uppercase; letter-spacing:.1em; }
  .gd-step-arrow { flex:none; width:24px; display:flex; align-items:flex-start; padding-top:36px; font-size:18px; color:var(--pale); }
  .gd-tag { font-size:11px; font-weight:500; letter-spacing:.15em; text-transform:uppercase; color:var(--mid); margin-bottom:16px; display:block; }
  .gd-story-txt h2 { font-family:'Playfair Display',serif; font-size:42px; font-weight:700; line-height:1.2; margin-bottom:20px; }
  .gd-story-txt h2 em { font-style:italic; color:var(--leaf); }
  .gd-story-txt p { font-size:16px; line-height:1.75; color:#4a5a4b; margin-bottom:16px; }

  /* HOW */
  .gd-how { padding:100px 80px; background:var(--mist); }
  .gd-sec-hdr { text-align:center; margin-bottom:64px; }
  .gd-sec-hdr .tag { font-size:11px; letter-spacing:.15em; text-transform:uppercase; color:var(--mid); margin-bottom:16px; display:block; }
  .gd-sec-hdr h2 { font-family:'Playfair Display',serif; font-size:46px; font-weight:700; line-height:1.15; }
  .gd-sec-hdr h2 em { font-style:italic; color:var(--leaf); }
  .gd-sec-hdr p { font-size:16px; color:#6b7c6c; margin-top:16px; max-width:480px; margin-left:auto; margin-right:auto; line-height:1.7; }
  .gd-how-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:24px; max-width:1000px; margin:0 auto; }
  .gd-how-card { text-align:center; padding:32px 20px; background:white; border-radius:16px; border:1px solid rgba(27,94,32,.1); transition:transform .25s; }
  .gd-how-card:hover { transform:translateY(-4px); }
  .gd-how-num { width:44px; height:44px; border-radius:50%; background:var(--forest); color:white; font-family:'Playfair Display',serif; font-size:20px; font-weight:700; display:flex; align-items:center; justify-content:center; margin:0 auto 16px; }
  .gd-how-title { font-family:'Playfair Display',serif; font-size:18px; font-weight:700; margin-bottom:10px; }
  .gd-how-desc { font-size:13px; color:#6b7c6c; line-height:1.65; }

  /* PLANS */
  .gd-plans { padding:100px 80px; background:var(--dark); }
  .gd-plans .gd-sec-hdr .tag { color:var(--light); }
  .gd-plans .gd-sec-hdr h2 { color:white; }
  .gd-plans .gd-sec-hdr h2 em { color:var(--light); }
  .gd-plans .gd-sec-hdr p { color:#8fa890; }
  .gd-plans-grid { display:grid; grid-template-columns:1fr 1.1fr 1fr; gap:20px; max-width:960px; margin:0 auto; }
  .gd-plan { border-radius:20px; padding:36px 32px; border:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.04); transition:transform .25s; position:relative; }
  .gd-plan:hover { transform:translateY(-6px); }
  .gd-plan.ft { background:var(--forest); border-color:var(--light); }
  .gd-plan-badge { position:absolute; top:-14px; left:50%; transform:translateX(-50%); background:var(--light); color:var(--dark); font-size:11px; font-weight:500; padding:5px 16px; border-radius:100px; white-space:nowrap; }
  .gd-plan-name { font-size:12px; font-weight:500; text-transform:uppercase; letter-spacing:.12em; color:var(--pale); margin-bottom:12px; }
  .gd-plan-price { font-family:'Playfair Display',serif; font-size:42px; font-weight:700; color:white; line-height:1; margin-bottom:6px; }
  .gd-plan-price span { font-size:16px; font-weight:400; color:#8fa890; }
  .gd-plan-desc { font-size:13px; color:#8fa890; margin-bottom:28px; line-height:1.5; }
  .gd-plan.ft .gd-plan-desc { color:var(--pale); }
  .gd-plan-feats { list-style:none; margin-bottom:32px; }
  .gd-plan-feats li { font-size:14px; color:#b0c4b1; padding:8px 0; border-bottom:1px solid rgba(255,255,255,.06); display:flex; gap:10px; }
  .gd-plan.ft .gd-plan-feats li { color:var(--pale); border-color:rgba(255,255,255,.15); }
  .gd-plan-feats li::before { content:'✓'; color:var(--light); font-weight:600; flex-shrink:0; }
  .gd-plan-btn { width:100%; padding:14px; border-radius:100px; font-size:14px; font-weight:500; cursor:pointer; font-family:'DM Sans',sans-serif; transition:transform .2s; }
  .gd-plan-btn:hover { transform:scale(1.02); }
  .gd-plan-btn.ghost { background:transparent; border:1px solid rgba(255,255,255,.2); color:white; }
  .gd-plan-btn.solid { background:white; color:var(--forest); border:none; }

  /* NURSERIES */
  .gd-nurs { padding:100px 80px; }
  .gd-nurs-inner { max-width:1100px; margin:0 auto; display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; }
  .gd-nurs h2 { font-family:'Playfair Display',serif; font-size:42px; font-weight:700; line-height:1.2; margin-bottom:20px; }
  .gd-nurs h2 em { font-style:italic; color:var(--leaf); }
  .gd-nurs > div > p { font-size:16px; color:#4a5a4b; line-height:1.75; margin-bottom:20px; }
  .gd-nurs-bens { list-style:none; margin-top:8px; }
  .gd-nurs-bens li { display:flex; gap:12px; align-items:flex-start; padding:12px 0; border-bottom:1px solid var(--pale); font-size:14px; color:#3a4a3b; }
  .gd-ben-icon { width:28px; height:28px; border-radius:8px; background:var(--mist); border:1px solid var(--pale); display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:14px; }
  .gd-nurs-card { background:var(--forest); border-radius:24px; padding:40px; color:white; }
  .gd-nurs-card h3 { font-family:'Playfair Display',serif; font-size:26px; margin-bottom:8px; }
  .gd-nurs-card > p { color:var(--pale); font-size:14px; margin-bottom:28px; }
  .gd-earn { background:rgba(255,255,255,.1); border-radius:14px; padding:20px; margin-bottom:20px; }
  .gd-earn-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid rgba(255,255,255,.1); font-size:14px; color:var(--pale); }
  .gd-earn-row:last-child { border-bottom:none; }
  .gd-earn-row strong { color:white; font-weight:500; }

  /* MAINTENANCE */
  .gd-maint { padding:100px 80px; background:var(--dark); }
  .gd-maint .gd-sec-hdr .tag { color:var(--light); }
  .gd-maint .gd-sec-hdr h2 { color:white; }
  .gd-maint .gd-sec-hdr h2 em { color:var(--light); }
  .gd-maint .gd-sec-hdr p { color:#8fa890; }
  .gd-maint-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; max-width:900px; margin:0 auto; }
  .gd-maint-card { border-radius:16px; padding:28px 24px; border:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.04); }
  .gd-maint-ico { width:48px; height:48px; border-radius:14px; background:rgba(102,187,106,.15); display:flex; align-items:center; justify-content:center; margin-bottom:16px; }
  .gd-maint-card h3 { font-family:'Playfair Display',serif; font-size:20px; color:white; margin-bottom:10px; }
  .gd-maint-card p { font-size:13px; color:#8fa890; line-height:1.65; }
  .gd-maint-price { margin-top:16px; font-size:18px; font-weight:500; color:var(--light); }

  /* CTA */
  .gd-cta { padding:120px 80px; background:var(--forest); text-align:center; position:relative; overflow:hidden; }
  .gd-cta::before { content:''; position:absolute; top:-80px; left:50%; transform:translateX(-50%); width:500px; height:500px; border-radius:50%; background:rgba(255,255,255,.04); }
  .gd-cta h2 { font-family:'Playfair Display',serif; font-size:52px; font-weight:900; color:white; line-height:1.1; margin-bottom:20px; position:relative; }
  .gd-cta h2 em { font-style:italic; color:var(--pale); }
  .gd-cta p { font-size:16px; color:var(--pale); margin-bottom:40px; max-width:440px; margin-left:auto; margin-right:auto; line-height:1.7; position:relative; }
  .gd-cta-btns { display:flex; gap:16px; justify-content:center; position:relative; }

  /* FOOTER */
  .gd-footer { padding:48px 80px; background:var(--dark); border-top:1px solid rgba(255,255,255,.06); display:flex; align-items:center; justify-content:space-between; }
  .gd-footer-brand { font-family:'Playfair Display',serif; font-size:20px; color:white; font-weight:700; }
  .gd-footer-brand span { font-weight:400; color:var(--light); }
  .gd-footer-tagline { font-size:12px; color:#4a6b4b; letter-spacing:.12em; text-transform:uppercase; margin-top:4px; }
  .gd-footer-links { display:flex; gap:28px; list-style:none; }
  .gd-footer-links a { font-size:13px; color:#4a6b4b; text-decoration:none; transition:color .2s; }
  .gd-footer-links a:hover { color:var(--light); }
  .gd-footer-copy { font-size:12px; color:#2a4a2b; }

  /* REVEAL & ANIMATIONS */
  .gd-reveal { opacity:0; transform:translateY(24px); transition:opacity .6s ease,transform .6s ease; }
  .gd-reveal.visible { opacity:1; transform:translateY(0); }
  .gd-hero-left .gd-eyebrow { animation:gdFU .7s ease .1s both; }
  .gd-hero-left .gd-h1     { animation:gdFU .7s ease .25s both; }
  .gd-hero-left .gd-hero-sub { animation:gdFU .7s ease .4s both; }
  .gd-hero-left .gd-hero-actions { animation:gdFU .7s ease .55s both; }
  @keyframes gdFU { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes gdFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
`;

/* ── Reveal hook ── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Logo drop SVG ── */
const DropLogo = () => (
  <svg width="32" height="40" viewBox="0 0 32 42" fill="none">
    <path d="M16 2C16 2 2 18 2 27C2 35 8.3 40 16 40C23.7 40 30 35 30 27C30 18 16 2 16 2Z" fill="#1B5E20" />
    <path d="M16 10C16 10 7 22 7 28C7 34 11 37 16 37C21 37 25 34 25 28C25 22 16 10 16 10Z" fill="#4CAF50" />
    <line x1="16" y1="11" x2="16" y2="36" stroke="#C8E6C9" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="22" x2="11" y2="27" stroke="#C8E6C9" strokeWidth="1" strokeLinecap="round" />
    <line x1="16" y1="22" x2="21" y2="27" stroke="#C8E6C9" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/* ── Nav ── */
const Nav = () => (
  <nav className="gd-nav">
    <a className="gd-nav-logo" href="#"><DropLogo /><span className="gd-nav-brand">Green<span>Drop</span></span></a>
    <ul className="gd-nav-links">
      {[["#how", "How it works"], ["#plans", "Plans"], ["#nurseries", "For Nurseries"], ["#maintenance", "Maintenance"]].map(([h, l]) => (
        <li key={l}><a href={h}>{l}</a></li>
      ))}
      <li><a href="#plans" className="gd-nav-cta">Get Started</a></li>
    </ul>
  </nav>
);

/* ── Hero ── */
const Hero = () => (
  <section className="gd-hero">
    <div className="gd-hero-left">
      <p className="gd-eyebrow">Plant delivery, reimagined</p>
      <h1 className="gd-h1">Your city's<br />nurseries,<br /><em>at your door.</em></h1>
      <p className="gd-hero-sub">GreenDrop connects local plant nurseries to plant lovers. Order, gift, or subscribe — we deliver life, right to your doorstep.</p>
      <div className="gd-hero-actions">
        <a href="#plans" className="btn-p">Order a plant →</a>
        <button className="btn-g" onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>How it works ↓</button>
      </div>
    </div>
    <div className="gd-hero-right">
      <svg className="gd-plant-svg" viewBox="0 0 340 420" fill="none">
        <path d="M170 20C170 20 60 130 60 210C60 280 108 330 170 330C232 330 280 280 280 210C280 130 170 20 170 20Z" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <path d="M170 60C170 60 90 150 90 215C90 268 125 300 170 300C215 300 250 268 250 215C250 150 170 60 170 60Z" fill="rgba(255,255,255,0.05)" />
        <path d="M170 290C170 240 168 190 168 140" stroke="#81C784" strokeWidth="6" strokeLinecap="round" />
        <path d="M168 200C140 185 110 183 105 195C120 200 148 202 168 200Z" fill="#4CAF50" />
        <path d="M169 186C200 170 230 169 233 181C218 186 192 188 169 186Z" fill="#66BB6A" />
        <path d="M168 160C144 144 118 142 114 154C129 158 150 160 168 160Z" fill="#4CAF50" />
        <path d="M169 148C196 132 222 131 225 143C210 148 188 150 169 148Z" fill="#81C784" />
        <circle cx="168" cy="120" r="14" fill="#FFF9C4" />
        <circle cx="168" cy="120" r="8" fill="#FFCA28" />
        <ellipse cx="120" cy="310" rx="6" ry="9" fill="rgba(100,181,246,0.7)" />
        <ellipse cx="170" cy="322" rx="5" ry="8" fill="rgba(100,181,246,0.6)" />
        <ellipse cx="218" cy="314" rx="6" ry="8.5" fill="rgba(100,181,246,0.65)" />
        <rect x="118" y="325" width="104" height="14" rx="7" fill="rgba(93,64,55,0.6)" />
      </svg>
      <div className="gd-stats">
        {[["50+", "Nurseries"], ["1200+", "Plants delivered"], ["4.9★", "Customer rating"]].map(([n, l]) => (
          <div className="gd-stat" key={l}><div className="gd-stat-num">{n}</div><div className="gd-stat-lbl">{l}</div></div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Story ── */
const storySteps = [
  { label: "Land", bg: "#E8F5E9", icon: <svg viewBox="0 0 36 36" fill="none" width={36} height={36}><rect x="4" y="20" width="28" height="12" rx="4" fill="#5D4037" /><rect x="6" y="18" width="24" height="4" rx="2" fill="#795548" /><ellipse cx="18" cy="18" rx="10" ry="4" fill="#6D4C41" /></svg> },
  { label: "Seed", bg: "#E8F5E9", icon: <svg viewBox="0 0 36 36" fill="none" width={36} height={36}><ellipse cx="18" cy="22" rx="7" ry="5" fill="#A1887F" /><ellipse cx="18" cy="22" rx="4.5" ry="3.2" fill="#BCAAA4" /><line x1="18" y1="17" x2="18" y2="10" stroke="#81C784" strokeWidth="2" strokeLinecap="round" /><line x1="18" y1="12" x2="13" y2="8" stroke="#81C784" strokeWidth="1.5" strokeLinecap="round" /><line x1="18" y1="12" x2="23" y2="8" stroke="#81C784" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { label: "Water", bg: "#E3F2FD", icon: <svg viewBox="0 0 36 36" fill="none" width={36} height={36}><ellipse cx="18" cy="12" rx="10" ry="6" fill="#B3E5FC" /><ellipse cx="11" cy="15" rx="7" ry="5" fill="#B3E5FC" /><ellipse cx="25" cy="14" rx="8" ry="5" fill="#B3E5FC" /><ellipse cx="18" cy="18" rx="12" ry="5" fill="#B3E5FC" /><path d="M13 22Q12 28 13 32" stroke="#42A5F5" strokeWidth="1.5" strokeLinecap="round" /><path d="M18 23Q17 29 18 33" stroke="#64B5F6" strokeWidth="1.5" strokeLinecap="round" /><path d="M23 22Q22 28 23 32" stroke="#42A5F5" strokeWidth="1.5" strokeLinecap="round" /></svg> },
  { label: "Growth", bg: "#E8F5E9", icon: <svg viewBox="0 0 36 36" fill="none" width={36} height={36}><line x1="18" y1="30" x2="18" y2="10" stroke="#388E3C" strokeWidth="3" strokeLinecap="round" /><path d="M18 22C10 18 4 18 3 22C9 24 14 24 18 22Z" fill="#4CAF50" /><path d="M18 16C26 12 32 12 33 16C27 18 22 18 18 16Z" fill="#66BB6A" /><circle cx="18" cy="8" r="5" fill="#FFF9C4" /><circle cx="18" cy="8" r="3" fill="#FFCA28" /></svg> },
];

const Story = () => {
  const r1 = useReveal(), r2 = useReveal();
  return (
    <section className="gd-story" id="how">
      <div className="gd-story-vis gd-reveal" ref={r1}>
        {storySteps.map((s, i) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'flex-start', flex: 1 }}>
            <div className="gd-step" style={{ flex: 1 }}>
              <div className="gd-step-icon" style={{ background: s.bg }}>{s.icon}</div>
              <span className="gd-step-lbl">{s.label}</span>
            </div>
            {i < storySteps.length - 1 && <div className="gd-step-arrow">→</div>}
          </div>
        ))}
      </div>
      <div className="gd-story-txt gd-reveal" ref={r2}>
        <span className="gd-tag">Our story</span>
        <h2>From <em>soil to soul</em> — the GreenDrop promise</h2>
        <p>Every plant has a journey. It starts as a seed in a nursery bed, nurtured by skilled hands, watered with care, until it's ready to bring life to someone's home.</p>
        <p>GreenDrop is the bridge between the nurseries growing these plants and the people who need them — with delivery, gifting, and maintenance all in one platform.</p>
        <a href="#plans" className="btn-p" style={{ marginTop: 8 }}>Start your journey →</a>
      </div>
    </section>
  );
};

/* ── How It Works ── */
const howSteps = [
  { n: "1", title: "Browse plants", desc: "Explore hundreds of plants from local nurseries near you — indoor, outdoor, rare, and gifting varieties." },
  { n: "2", title: "Choose your plan", desc: "Order once as a normal buyer, or go Premium for exclusive discounts, free delivery, and priority access." },
  { n: "3", title: "We deliver", desc: "The nursery partner prepares your plant with care. We handle the last-mile delivery to your door." },
  { n: "4", title: "We maintain", desc: "Subscribe to our maintenance plan and our nursery experts visit regularly to keep your plant thriving." },
];

const HowItWorks = () => {
  const rh = useReveal(), rg = useReveal();
  return (
    <section className="gd-how">
      <div className="gd-sec-hdr gd-reveal" ref={rh}>
        <span className="tag">Simple process</span>
        <h2>Order in <em>4 easy steps</em></h2>
      </div>
      <div className="gd-how-grid gd-reveal" ref={rg}>
        {howSteps.map(s => (
          <div className="gd-how-card" key={s.n}>
            <div className="gd-how-num">{s.n}</div>
            <div className="gd-how-title">{s.title}</div>
            <p className="gd-how-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── Plans ── */
const plans = [
  { name: "Casual Buyer", price: "₹0", period: "/ month", desc: "Pay only when you order. No commitments.", feats: ["Browse all nurseries", "Standard plant pricing", "Delivery at ₹49–₹99", "Gift plants to anyone", "Basic order tracking"], btn: "Get started free", btnType: "ghost", ft: false },
  { name: "Premium Member", price: "₹299", period: "/ month", desc: "Best for regular plant lovers who want savings.", feats: ["15% off all plants always", "Free delivery on every order", "Early access to rare plants", "Priority maintenance slots", "Exclusive seasonal bundles", "Dedicated plant advisor"], btn: "Join Premium →", btnType: "solid", ft: true },
  { name: "Corporate / Office", price: "₹999", period: "/ month", desc: "For offices, cafes, and commercial spaces.", feats: ["Curated office plant setup", "Monthly plant rotation", "Dedicated maintenance visits", "Branded gift plant service", "Bulk order discounts"], btn: "Talk to us →", btnType: "ghost", ft: false },
];

const Plans = () => {
  const rh = useReveal(), rg = useReveal();
  return (
    <section className="gd-plans" id="plans">
      <div className="gd-sec-hdr gd-reveal" ref={rh}>
        <span className="tag">Pricing</span>
        <h2>Choose your <em>green plan</em></h2>
        <p>Whether you're buying one plant or building a garden, we have a plan that grows with you.</p>
      </div>
      <div className="gd-plans-grid gd-reveal" ref={rg}>
        {plans.map(p => (
          <div className={`gd-plan${p.ft ? " ft" : ""}`} key={p.name}>
            {p.ft && <span className="gd-plan-badge">Most Popular</span>}
            <p className="gd-plan-name">{p.name}</p>
            <div className="gd-plan-price">{p.price} <span>{p.period}</span></div>
            <p className="gd-plan-desc">{p.desc}</p>
            <ul className="gd-plan-feats">{p.feats.map(f => <li key={f}>{f}</li>)}</ul>
            <button className={`gd-plan-btn ${p.btnType}`}>{p.btn}</button>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── Nurseries ── */
const benefits = [
  { icon: "🌿", text: <><strong>You keep 80%</strong> of every sale. We take only 20% as our platform fee.</> },
  { icon: "📦", text: <><strong>Zero logistics headache.</strong> GreenDrop manages last-mile delivery for you.</> },
  { icon: "🔧", text: <><strong>Earn from maintenance</strong> — offer ongoing plant care services through our platform.</> },
  { icon: "📊", text: <><strong>Dashboard & insights</strong> — track orders, earnings, and customer feedback in real time.</> },
];

const Nurseries = () => {
  const r1 = useReveal(), r2 = useReveal();
  return (
    <section className="gd-nurs" id="nurseries">
      <div className="gd-nurs-inner">
        <div className="gd-reveal" ref={r1}>
          <span className="gd-tag">For nurseries</span>
          <h2>Grow your <em>nursery revenue</em> with GreenDrop</h2>
          <p>Join our platform and reach hundreds of plant buyers in your city. We handle delivery and customer support — you focus on growing the best plants.</p>
          <ul className="gd-nurs-bens">
            {benefits.map((b, i) => (
              <li key={i}><span className="gd-ben-icon">{b.icon}</span><div>{b.text}</div></li>
            ))}
          </ul>
          <a href="#" className="btn-p" style={{ marginTop: 28 }}>Register your nursery →</a>
        </div>
        <div className="gd-nurs-card gd-reveal" ref={r2}>
          <h3>Sample monthly earnings</h3>
          <p>Based on 40 plants sold/month at avg. ₹350</p>
          <div className="gd-earn">
            <div className="gd-earn-row"><span>Total plant sales</span><strong>₹14,000</strong></div>
            <div className="gd-earn-row"><span>GreenDrop platform fee (20%)</span><strong style={{ color: "#ef9a9a" }}>– ₹2,800</strong></div>
            <div className="gd-earn-row"><span>Maintenance services (3 clients)</span><strong>+ ₹3,600</strong></div>
            <div className="gd-earn-row" style={{ borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 10, marginTop: 4 }}>
              <span style={{ fontWeight: 500, color: "white" }}>Net monthly income</span>
              <strong style={{ color: "#A5D6A7", fontSize: 20 }}>₹14,800</strong>
            </div>
          </div>
          <p style={{ fontSize: 12, color: "rgba(200,230,201,0.6)", margin: 0 }}>Scale to 100+ sales and ₹40,000+/month is achievable.</p>
        </div>
      </div>
    </section>
  );
};

/* ── Maintenance ── */
const maintCards = [
  {
    title: "Basic Care", price: "₹499 / visit", desc: "Monthly visit by a nursery expert. Watering schedule check, soil top-up, leaf cleaning, and health assessment.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C12 2 5 8 5 14C5 18 8.1 21 12 21C15.9 21 19 18 19 14C19 8 12 2 12 2Z" fill="#66BB6A" /><line x1="12" y1="4" x2="12" y2="19" stroke="#C8E6C9" strokeWidth="1.2" strokeLinecap="round" /></svg>
  },
  {
    title: "Monthly Plan", price: "₹1,499 / month", desc: "4 visits/month with watering, repotting when needed, pest treatment, fertiliser, and a detailed health report.", highlight: true,
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#66BB6A" strokeWidth="1.5" /><path d="M12 7C12 7 8 10 8 13C8 15.2 9.8 17 12 17C14.2 17 16 15.2 16 13C16 10 12 7 12 7Z" fill="#66BB6A" /></svg>
  },
  {
    title: "Premium Care", price: "₹2,999 / month", desc: "Unlimited visits, 24/7 plant doctor on chat, seasonal replanting, custom soil mixes, and guaranteed plant health.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3L13.9 8.9H20L15 12.6L16.9 18.5L12 14.8L7.1 18.5L9 12.6L4 8.9H10.1L12 3Z" fill="#FFD54F" /></svg>
  },
];

const Maintenance = () => {
  const rh = useReveal(), rg = useReveal();
  return (
    <section className="gd-maint" id="maintenance">
      <div className="gd-sec-hdr gd-reveal" ref={rh}>
        <span className="tag">Plant care</span>
        <h2>Maintenance <em>plans</em></h2>
        <p>Don't let your plants die. Our nursery-trained experts visit your home or office to keep every plant healthy and beautiful.</p>
      </div>
      <div className="gd-maint-grid gd-reveal" ref={rg}>
        {maintCards.map(c => (
          <div className="gd-maint-card" key={c.title} style={c.highlight ? { borderColor: "rgba(102,187,106,0.3)" } : {}}>
            <div className="gd-maint-ico">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <div className="gd-maint-price">{c.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── CTA ── */
const CTA = () => (
  <section className="gd-cta">
    <h2>Let's <em>grow something</em><br />beautiful together.</h2>
    <p>Join thousands of plant lovers across the city. Order your first plant today — delivered with care, from nursery to your door.</p>
    <div className="gd-cta-btns">
      <a href="#plans" className="btn-w">Order your first plant</a>
      <a href="#nurseries" className="btn-ow">Register your nursery</a>
    </div>
  </section>
);

/* ── Footer ── */
const Footer = () => (
  <footer className="gd-footer">
    <div>
      <div className="gd-footer-brand">Green<span>Drop</span></div>
      <div className="gd-footer-tagline">Nurture · Deliver · Grow</div>
    </div>
    <ul className="gd-footer-links">
      {[["#how", "How it works"], ["#plans", "Pricing"], ["#nurseries", "For Nurseries"], ["#maintenance", "Maintenance"], ["#", "Contact"]].map(([h, l]) => (
        <li key={l}><a href={h}>{l}</a></li>
      ))}
    </ul>
    <div className="gd-footer-copy">© 2026 GreenDrop. All rights reserved.</div>
  </footer>
);

/* ── Root ── */
export default function GreenDrop() {
  return (
    <>
      <style>{styles}</style>
      <div className="gd">
        <Nav />
        <Hero />
        <Story />
        <HowItWorks />
        <Plans />
        <Nurseries />
        <Maintenance />
        <CTA />
        <Footer />
      </div>
    </>
  );
}