import React, { useEffect, useState, useRef } from 'react';
import {
  Github, Linkedin, Mail, ExternalLink, X, ArrowRight,
  Briefcase, Code2, Send, MapPin, Calendar,
  CheckCircle, Layers,
  ChevronRight, Globe, Menu
} from 'lucide-react';
import HomePage from './HomePage';

type PageName = 'home' | 'work' | 'about' | 'contact' | 'start-project';
type PageTarget = PageName | 'services';

type PageProps = {
  setPage: (page: PageTarget) => void;
};

// ─── WARM EDITORIAL PALETTE ───────────────────────────────────────────────────
// Base: warm cream. Accents: muted sage and cognac.
// Think premium editorial — not dark mode, not clinical white.
const C = {
  bg:          '#f6f3ed',
  bgAlt:       '#ece8df',
  bgCard:      '#fcfbf8',
  bgCardWarm:  '#f8f5ee',
  bgDeep:      '#292722',
  bgDeepMid:   '#39362f',
  cream:       '#f6f3ed',
  textDark:    '#282722',
  textMid:     '#5c584f',
  textDim:     '#746e63',
  teal:        '#4f705e',
  tealDark:    '#3e594b',
  tealSoft:    'rgba(79,112,94,0.12)',
  tealBorder:  'rgba(79,112,94,0.28)',
  cognac:      '#a87955',
  cognacSoft:  'rgba(168,121,85,0.1)',
  border:      'rgba(55,49,39,0.1)',
  borderMed:   'rgba(55,49,39,0.18)',
  shadow:      '0 8px 28px rgba(40,36,28,0.07)',
  shadowMd:    '0 14px 40px rgba(40,36,28,0.1)',
  shadowLg:    '0 24px 64px rgba(40,36,28,0.14)',
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:${C.bg};color:${C.textDark};}

  @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.85)}}
  @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes slideLeft{from{opacity:0;transform:translateX(32px)}to{opacity:1;transform:translateX(0)}}
  @keyframes float{0%,100%{transform:translateY(0px)}50%{transform:translateY(-12px)}}
  @keyframes spinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  @keyframes countUp{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
  @keyframes drawLine{from{width:0}to{width:100%}}
  @keyframes gradMove{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}

  .fadeUp{animation:fadeUp .65s cubic-bezier(.22,1,.36,1) both;}
  .fadeIn{animation:fadeIn .5s ease both;}
  .float{animation:float 4s ease-in-out infinite;}

  ::-webkit-scrollbar{width:5px;}
  ::-webkit-scrollbar-track{background:${C.bg};}
  ::-webkit-scrollbar-thumb{background:${C.cognac};border-radius:3px;opacity:.5;}

  input,textarea,select{color:${C.textDark}!important;}
  input::placeholder,textarea::placeholder{color:${C.textDim}!important;}
  select option{background:#fff;color:${C.textDark};}

  .card-hover{transition:all .28s cubic-bezier(.22,1,.36,1);}
  .card-hover:hover{transform:translateY(-5px);box-shadow:${C.shadowLg};}
  .work-filter{border:1px solid ${C.borderMed};background:transparent;color:${C.textMid};cursor:pointer;border-radius:999px;padding:10px 16px;font:500 13px "DM Sans",sans-serif;transition:all .2s ease;}
  .work-filter:hover,.work-filter[aria-pressed="true"]{border-color:${C.teal};background:${C.teal};color:#fff;}
  .work-visual img{transition:transform .65s cubic-bezier(.2,.8,.2,1);}
  .work-visual:hover img{transform:scale(1.035);}
  .work-modal-backdrop{animation:fadeIn .18s ease both;}
  .work-modal-panel{animation:fadeUp .25s cubic-bezier(.2,.8,.2,1) both;}
  .hero-grid{grid-template-columns:1.04fr .96fr;}
  .work-hero-grid{grid-template-columns:1fr .8fr;}
  .work-feature-card{grid-template-columns:1.2fr 1fr;}
  .work-card-grid{grid-template-columns:repeat(2,minmax(0,1fr));}
  .featured-work-card{display:grid;grid-template-columns:1.2fr 1fr;}
  .featured-work-supporting{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin-top:22px;}
  .platform-section{display:grid;grid-template-columns: .9fr 1.1fr;gap:56px;align-items:center;}
  .platform-points{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;}
  @media (max-width: 900px){
    .nav-links{gap:18px!important;}
    .hero-grid,.work-hero-grid{grid-template-columns:1fr;}
    .work-feature-card{grid-template-columns:1fr!important;}
    .featured-work-card,.platform-section{grid-template-columns:1fr;}
    .featured-work-image{min-height:320px!important;}
    .platform-points{grid-template-columns:repeat(3,minmax(0,1fr));}
    .hero-showcase{min-height:390px!important;}
    .work-card-grid{grid-template-columns:1fr 1fr;}
  }

  .teal-btn{
    background:${C.teal};color:#fff;border:none;cursor:pointer;
    font-family:"DM Sans",sans-serif;font-weight:600;
    transition:all .22s ease;
    display:inline-flex;align-items:center;gap:8px;
  }
  .teal-btn:hover{background:${C.tealDark};transform:translateY(-1px);box-shadow:0 8px 24px ${C.tealBorder};}

  .ghost-btn{
    background:transparent;border:1.5px solid ${C.borderMed};cursor:pointer;
    font-family:"DM Sans",sans-serif;font-weight:500;color:${C.textMid};
    transition:all .22s ease;display:inline-flex;align-items:center;gap:8px;
  }
  .ghost-btn:hover{border-color:${C.teal};color:${C.teal};transform:translateY(-1px);}
  .menu-button{display:none;}
  .nav-links{display:flex;gap:32px;align-items:center;}
  .hero-inner{padding:120px 48px 100px;}
  .section-inner{padding-left:48px!important;padding-right:48px!important;}
  .service-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
  .audience-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
  .process-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;}
  .project-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}
  .intro-grid{grid-template-columns:1fr 1fr!important;}
  .footer-grid{grid-template-columns:1.5fr 0.7fr 0.9fr 1fr!important;}
  @media (max-width: 760px){
    nav{padding:14px 20px!important;}
    .nav-links{
      display:${'none'};
      position:absolute;top:64px;left:16px;right:16px;
      flex-direction:column;gap:0;align-items:stretch;
      padding:10px;background:${C.bgCard};border:1px solid ${C.border};
      border-radius:14px;box-shadow:${C.shadowLg};
    }
    .nav-links.open{display:flex;}
    .nav-links > button:not(.teal-btn){color:${C.textMid}!important;text-align:left;padding:12px 14px!important;}
    .nav-links .teal-btn{width:100%;justify-content:center;margin-top:8px;color:#fff!important;}
    .menu-button{display:flex!important;}
    .hero-inner{padding:104px 20px 72px!important;}
    .section-inner{padding-left:20px!important;padding-right:20px!important;}
    .service-grid,.audience-grid,.process-grid,.project-grid,.work-card-grid{grid-template-columns:1fr!important;}
    .intro-grid{grid-template-columns:1fr!important;}
    .footer-grid{grid-template-columns:1fr 1fr!important;}
    .featured-work-supporting{grid-template-columns:1fr;}
    .platform-points{grid-template-columns:1fr;}
  }
  @media (max-width: 900px){
    .about-hero-grid,.about-story-grid{grid-template-columns:1fr!important;gap:40px!important;}
    .about-story-sticky{position:static!important;}
  }
  @media (max-width: 760px){
    .about-hero-band,.contact-hero-band{padding:104px 22px 64px!important;}
    .about-section{padding:70px 0!important;}
    .about-section-inner{padding:0 22px!important;}
    .about-cta{padding:72px 22px!important;}
    .contact-content{padding:42px 20px!important;}
    .contact-booking{max-width:100%;flex-wrap:wrap;justify-content:center;padding:14px 18px!important;gap:10px!important;}
    .contact-form-panel{padding:clamp(22px,6vw,34px)!important;}
  }
  @media (prefers-reduced-motion: reduce){
    *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;}
  }
`;

// ─── FLOATING ORBS (decorative bg element) ───────────────────────────────────
function Orbs({ variant = 'light' }) {
  const orbs = variant === 'dark'
    ? [
        { w:500, h:500, top:'-15%', right:'-10%', bg:'rgba(102,135,119,0.12)' },
        { w:400, h:400, bottom:'-10%', left:'-8%', bg:'rgba(168,121,85,0.12)' },
        { w:300, h:300, top:'40%', left:'30%', bg:'rgba(102,135,119,0.06)' },
      ]
    : [
        { w:600, h:600, top:'-20%', right:'-15%', bg:'rgba(102,135,119,0.07)' },
        { w:400, h:400, bottom:'-5%', left:'-8%', bg:'rgba(168,121,85,0.06)' },
      ];
  return (
    <>
      {orbs.map((o, i) => (
        <div key={i} style={{
          position:'absolute', width:o.w, height:o.h, borderRadius:'50%',
          top:o.top, right:o.right, bottom:o.bottom, left:o.left,
          background:`radial-gradient(circle,${o.bg} 0%,transparent 70%)`,
          pointerEvents:'none', zIndex:0,
        }}/>
      ))}
    </>
  );
}

// ─── GRID TEXTURE ────────────────────────────────────────────────────────────
function GridTexture({ dark = false }) {
  const c = dark ? 'rgba(255,255,255,0.03)' : 'rgba(100,50,20,0.04)';
  return (
    <div style={{
      position:'absolute', inset:0, zIndex:0, pointerEvents:'none',
      backgroundImage:`linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`,
      backgroundSize:'56px 56px',
    }}/>
  );
}

// ─── PROGRESS BAR ────────────────────────────────────────────────────────────
function ProgressBar() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const fn = () => {
      const tot = document.documentElement.scrollHeight - window.innerHeight;
      setPct(tot > 0 ? (window.scrollY / tot) * 100 : 0);
    };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <div style={{position:'fixed',top:0,left:0,right:0,height:3,zIndex:400,background:'transparent'}}>
      <div style={{height:'100%',width:`${pct}%`,background:`linear-gradient(90deg,${C.teal},#a1b6a8)`,transition:'width 0.1s',borderRadius:'0 2px 2px 0',boxShadow:`0 0 8px ${C.tealBorder}`}}/>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ page, setPage }: { page: PageName; setPage: PageProps['setPage'] }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navLinks: {id: PageTarget; label: string}[] = [
    { id:'home', label:'Home' },
    { id:'services', label:'Services' },
    { id:'work', label:'Our Work' },
    { id:'about', label:'About' },
    { id:'contact', label:'Contact' },
  ];
  const navigate = (id:PageTarget) => {
    setMenuOpen(false);
    setPage(id);
  };

  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:300,
      padding: scrolled ? '10px 48px' : '20px 48px',
      display:'flex',alignItems:'center',justifyContent:'space-between',
      background: scrolled ? 'rgba(246,243,237,0.97)' : 'rgba(246,243,237,0.94)',
      backdropFilter:'blur(20px) saturate(1.5)',
      borderBottom:`1px solid ${C.border}`,
      boxShadow: scrolled ? C.shadow : 'none',
      transition:'all 0.35s cubic-bezier(.22,1,.36,1)',
    }}>
      <button onClick={()=>setPage('home')} style={{
        background:'none',border:'none',cursor:'pointer',
        fontFamily:"'Playfair Display',serif",fontSize:22,
        color:C.textDark,
        letterSpacing:'0.05em',transition:'color 0.3s',
        fontWeight:700,
      }}>SafiBase</button>

      <button className="menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)} style={{
        alignItems:'center',justifyContent:'center',width:40,height:40,borderRadius:10,
        background:C.bgAlt,
        border:`1px solid ${C.border}`,
        color:C.textDark,cursor:'pointer'
      }}><Menu size={20}/></button>
      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        {navLinks.map(l => (
          <button key={l.id} onClick={()=>navigate(l.id)} style={{
            background:'none',border:'none',cursor:'pointer',
            color: page===l.id ? C.teal : C.textMid,
            fontSize:12,letterSpacing:'0.1em',textTransform:'uppercase',
            fontFamily:"'DM Sans',sans-serif",fontWeight:500,
            transition:'all 0.2s',
            borderBottom: page===l.id ? `1.5px solid ${C.teal}` : '1.5px solid transparent',
            paddingBottom:3,
          }}>{l.label}</button>
        ))}
        <button className="teal-btn" onClick={()=>navigate('start-project')} style={{padding:'11px 18px',borderRadius:10,fontSize:12}}>Start a Project <ArrowRight size={13}/></button>
      </div>
    </nav>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setPage }: PageProps) {
  const exploreLinks: {label:string; target:PageTarget}[] = [
    {label:'Home',target:'home'},
    {label:'Our Work',target:'work'},
    {label:'About',target:'about'},
    {label:'Contact',target:'contact'},
    {label:'Start a Project',target:'start-project'},
  ];

  return (
    <footer style={{background:C.bgDeep,padding:'64px 48px 28px',position:'relative',overflow:'hidden'}}>
      <Orbs variant="dark"/>
      <div style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
        <div className="footer-grid" style={{display:'grid',gap:40,paddingBottom:44}}>
          <div>
            <button onClick={()=>setPage('home')} style={{background:'none',border:'none',cursor:'pointer',fontFamily:"'Playfair Display',serif",fontSize:24,color:'#fff',fontWeight:700,display:'block',marginBottom:12}}>SafiBase</button>
            <p style={{color:'rgba(255,255,255,0.48)',fontSize:13,lineHeight:1.75,maxWidth:300}}>Websites and practical website support for small businesses in Toronto and the GTA.</p>
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Explore</p>
            {exploreLinks.map(({label,target})=><button key={target} onClick={()=>setPage(target)} style={{display:'block',background:'none',border:'none',color:'rgba(255,255,255,0.58)',padding:'5px 0',cursor:'pointer',fontSize:13,fontFamily:"'DM Sans',sans-serif"}}>{label}</button>)}
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Services</p>
            {['Website Design & Development','Website Redesign','Website Maintenance & Support'].map(label=><button key={label} onClick={()=>setPage('services')} style={{display:'block',background:'none',border:'none',color:'rgba(255,255,255,0.58)',padding:'5px 0',cursor:'pointer',fontSize:13,fontFamily:"'DM Sans',sans-serif",textAlign:'left'}}>{label}</button>)}
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Contact</p>
            <a href="mailto:hello@safibase.ca" style={{color:'rgba(255,255,255,0.58)',fontSize:13,textDecoration:'none'}}>hello@safibase.ca</a>
            <div style={{display:'flex',gap:10,marginTop:18}}>
        {[
          {href:'https://github.com/EGichuhi',icon:<Github size={15}/>,label:'SafiBase on GitHub'},
          {href:'https://www.linkedin.com/in/eunicegichuhi/',icon:<Linkedin size={15}/>,label:'Eunice on LinkedIn'},
          {href:'mailto:hello@safibase.ca',icon:<Mail size={15}/>,label:'Email SafiBase'},
        ].map((s,i) => (
          <a key={i} href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={s.label}
            style={{width:38,height:38,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.12)',color:'rgba(255,255,255,0.5)',textDecoration:'none',transition:'all 0.2s'}}
            onMouseEnter={e=>{e.currentTarget.style.color=C.teal;e.currentTarget.style.borderColor=C.tealBorder;e.currentTarget.style.background='rgba(45,180,148,0.12)';}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(255,255,255,0.5)';e.currentTarget.style.borderColor='rgba(255,255,255,0.12)';e.currentTarget.style.background='rgba(255,255,255,0.07)';}}
          >{s.icon}</a>
        ))}
            </div>
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,0.1)',paddingTop:22,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
          <p style={{color:'rgba(255,255,255,0.38)',fontSize:12}}>© {new Date().getFullYear()} SafiBase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: HOME
// ═══════════════════════════════════════════════════════════════════════════════
// ── Intersection-observer fade-up hook ────────────────────────────────────────
function useFadeUp(): [React.RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [ref, visible] = useFadeUp();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(56px)',
      transition: `opacity 1s ${delay}s cubic-bezier(.22,1,.36,1), transform 1.1s ${delay}s cubic-bezier(.22,1,.36,1)`,
    }}>
      {children}
    </div>
  );
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const skills = [
  { group:'New websites', items:['Custom design','Responsive pages','Contact forms','Basic SEO','Launch support'] },
  { group:'Website redesign', items:['Visual refresh','Clear navigation','Service presentation','Mobile usability'] },
  { group:'Ongoing support', items:['Content updates','Image updates','Link and form checks','Minor design changes'] },
];


const values = [
  { icon:<CheckCircle size={20}/>, title:'Clear communication', desc:'You’ll know what we’re working on, what we need from you and what comes next.' },
  { icon:<Globe size={20}/>, title:'Designed for customers', desc:'We make your services easy to understand and your next steps easy to find.' },
  { icon:<Code2 size={20}/>, title:'Practical by design', desc:'We focus on useful improvements without adding complexity your business doesn’t need.' },
  { icon:<Layers size={20}/>, title:'Support beyond launch', desc:'Get help with website updates and small changes as your business evolves.' },
];

// ─────────────────────────────────────────────────────────────────────────────
function AboutPage({ setPage }: PageProps) {

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* ── HERO BAND ────────────────────────────────────────────────────── */}
      <div className="about-hero-band" style={{
        background: C.bgDeep,
        padding: '130px 48px 100px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <GridTexture dark />
        <Orbs variant="dark" />

        {/* Animated ring */}
        <div style={{
          position:'absolute',width:600,height:600,borderRadius:'50%',
          border:'1px solid rgba(45,180,148,0.07)',
          top:'50%',left:'50%',transform:'translate(-50%,-50%)',zIndex:0,
          animation:'spinSlow 40s linear infinite',
        }}/>

        <div style={{ maxWidth:1100, margin:'0 auto', position:'relative', zIndex:1 }}>
          <button
            onClick={()=>setPage('home')}
            style={{
              background:'none',border:'none',cursor:'pointer',
              color:'rgba(255,255,255,0.35)',fontSize:13,
              fontFamily:"'DM Sans',sans-serif",
              display:'flex',alignItems:'center',gap:6,marginBottom:36,
              transition:'color .2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,.65)'}
            onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.35)'}
          >
            <ChevronRight size={13} style={{transform:'rotate(180deg)'}}/> Back to Home
          </button>

          <div className="about-hero-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
            {/* Left: text */}
            <div>
              <span style={{
                display:'inline-block',padding:'5px 16px',borderRadius:20,
                background: C.tealSoft, border:`1px solid ${C.tealBorder}`,
                color:C.teal, fontSize:11, letterSpacing:'0.14em',
                textTransform:'uppercase', fontFamily:"'DM Sans',sans-serif",
                fontWeight:600, marginBottom:20,
              }}>About SafiBase</span>

              <h1 style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:'clamp(36px,5.5vw,64px)',
                color:'#fff', lineHeight:1.1, marginBottom:24,
                letterSpacing:'-0.02em',
              }}>
                Hi, I’m Eunice<br/>
                <span style={{
                  background:'linear-gradient(135deg,#2db494,#6ee8cc)',
                  WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
                }}>
                  I help small businesses grow online.
                </span>
              </h1>

              <p style={{
                color:'rgba(255,255,255,0.58)',fontSize:17,lineHeight:1.85,
                fontFamily:"'DM Sans',sans-serif",marginBottom:36,
              }}>
                I founded SafiBase to help Toronto and GTA business owners build a clearer,
                more professional online presence with websites that make it easier for
                customers to understand their services and get in touch.
              </p>

              <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <button
                  onClick={()=>setPage('start-project')}
                  style={{
                    padding:'13px 28px',borderRadius:11,background:C.teal,
                    color:'#fff',fontWeight:600,border:'none',cursor:'pointer',
                    fontSize:14,fontFamily:"'DM Sans',sans-serif",
                    display:'inline-flex',alignItems:'center',gap:8,transition:'all .22s',
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.tealDark;e.currentTarget.style.transform='translateY(-1px)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background=C.teal;e.currentTarget.style.transform='none';}}
                >
                  Start a Project <ArrowRight size={15}/>
                </button>
              </div>
            </div>

            {/* Right: photo + quick facts */}
            <div style={{ display:'flex', flexDirection:'column', gap:20, alignItems:'center' }}>
              <div style={{ position:'relative' }}>
                <img
                  src="eunice-pro.jpeg"
                  alt="Eunice Gichuhi"
                  width="260"
                  height="320"
                  fetchPriority="high"
                  style={{
                    width:260,height:320,objectFit:'cover',
                    borderRadius:20,display:'block',
                    boxShadow:'0 24px 60px rgba(0,0,0,0.5)',
                  }}
                />
                {/* Teal offset frame */}
                <div style={{
                  position:'absolute',inset:0,borderRadius:20,
                  border:`2px solid ${C.teal}`,
                  transform:'translate(10px,10px)',zIndex:-1,opacity:.35,
                }}/>
                {/* Floating badge */}
                <div style={{
                  position:'absolute',bottom:-16,right:-16,
                  padding:'10px 18px',borderRadius:12,
                  background:'#fff',boxShadow:C.shadowMd,
                  display:'flex',alignItems:'center',gap:8,
                }}>
                  <div style={{width:8,height:8,borderRadius:'50%',background:C.teal,boxShadow:`0 0 8px ${C.teal}`,animation:'pulse 2s infinite'}}/>
                  <span style={{color:C.textDark,fontSize:12,fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>Available for new projects</span>                </div>
              </div>

              {/* Quick facts pill row */}
              <div style={{ display:'flex', flexWrap:'wrap', gap:10, justifyContent:'center', maxWidth:300 }}>
                {[
                  { icon:<MapPin size={12}/>,    text:'Toronto, ON' },
                  { icon:<Briefcase size={12}/>,                   text:'Founder, SafiBase' },
                ].map((f,i) => (
                  <div key={i} style={{
                    display:'flex',alignItems:'center',gap:7,
                    padding:'7px 14px',borderRadius:20,
                    background:'rgba(255,255,255,0.07)',
                    border:'1px solid rgba(255,255,255,0.12)',
                    color:'rgba(255,255,255,0.65)',
                    fontSize:12,fontFamily:"'DM Sans',sans-serif",
                  }}>
                    <span style={{color:C.teal}}>{f.icon}</span>{f.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MY STORY ─────────────────────────────────────────────────────── */}
      <section className="about-section" style={{ padding:'100px 0', background:C.bg, position:'relative', overflow:'hidden' }}>
        <Orbs/>
        <GridTexture/>
        <div className="about-section-inner" style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
          <div className="about-story-grid" style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:80, alignItems:'start' }}>

            {/* Sticky label side */}
              <FadeSection>
                <div className="about-story-sticky" style={{ position:'sticky', top:120 }}>
                  <span style={{
                    display:'inline-block',padding:'5px 16px',borderRadius:20,
                    background:C.tealSoft,border:`1px solid ${C.tealBorder}`,
                    color:C.teal,fontSize:11,letterSpacing:'0.14em',
                    textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",
                    fontWeight:600,marginBottom:20,
                  }}>My Story</span>
                  <h2 style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:'clamp(28px,3.5vw,42px)',
                    color:C.textDark,lineHeight:1.2,marginBottom:24,
                  }}>
                    From engineering<br/>to small-business<br/>websites.
                  </h2>
                  <div style={{
                    width:48,height:3,
                    background:`linear-gradient(90deg,${C.teal},${C.cognac})`,
                    borderRadius:2,
                  }}/>
              
                  {/* Casual photo */}
                  <div style={{ marginTop:36, position:'relative', display:'inline-block' }}>
                    <img
                      src="eunice-casual.png"
                      alt="Eunice"
                      loading="lazy"
                      decoding="async"
                      style={{
                        width:200, height:240, objectFit:'cover', objectPosition:'top center',
                        borderRadius:16, display:'block',
                        boxShadow:'0 16px 48px rgba(60,20,5,0.15)',
                        border:`3px solid ${C.bgAlt}`,
                      }}
                    />
                    <div style={{
                      position:'absolute', bottom:-14, left:'50%',
                      transform:'translateX(-50%)',
                      background:C.bgDeep, color:'rgba(255,255,255,0.7)',
                      fontSize:11, padding:'5px 14px', borderRadius:20,
                      fontFamily:"'DM Sans',sans-serif", whiteSpace:'nowrap',
                      letterSpacing:'0.06em',
                    }}>
                      Waterloo → Toronto → Safibase
                    </div>
                  </div>
              
                </div>
              </FadeSection>

            {/* Story paragraphs */}
            <div style={{ display:'flex', flexDirection:'column', gap:28 }}>
              {[
                `I’m Eunice, founder of SafiBase. My engineering background taught me to pay attention to detail and solve problems step by step. I bring that practical approach to every website project.`,

`Small business owners are busy serving their customers. A website should make that work easier to find and understand—not add another layer of confusion.`,

`SafiBase works with local service businesses, contractors, salons, consultants and independent professionals. We build new websites, improve existing ones and provide practical support after launch.`,

`The process is personal and straightforward: learn about the business, agree on what the website needs to do, then design, build and review it together.`,].map((para, i) => (
                <FadeSection key={i} delay={i * 0.08}>
                  <p style={{
                    color: i === 0 ? C.textMid : C.textDim,
                    fontSize: i === 0 ? 17 : 16,
                    lineHeight:1.9,
                    fontFamily:"'DM Sans',sans-serif",
                    fontWeight: i === 0 ? 400 : 300,
                  }}>{para}</p>
                </FadeSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────────────── */}
      <section className="about-section" style={{ padding:'100px 0', background:C.bgAlt, position:'relative', overflow:'hidden' }}>
        <GridTexture/>
        <div className="about-section-inner" style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
          <FadeSection>
            <div style={{ textAlign:'center', marginBottom:68 }}>
              <span style={{
                display:'inline-block',padding:'5px 16px',borderRadius:20,
                background:C.cognacSoft,border:`1px solid rgba(196,98,45,0.25)`,
                color:C.cognac,fontSize:11,letterSpacing:'0.14em',
                textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",
                fontWeight:600,marginBottom:16,
              }}>How I Work</span>
              <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:'clamp(28px,4vw,42px)',color:C.textDark }}>Principles I Build By</h2>
            </div>
          </FadeSection>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:22 }}>
            {values.map((v,i) => (
              <FadeSection key={i} delay={i * 0.08}>
                <div style={{
                  padding:'34px 28px',borderRadius:20,
                  background:C.bgCard,border:`1px solid ${C.border}`,
                  boxShadow:C.shadow,
                  transition:'all .28s cubic-bezier(.22,1,.36,1)',
                  position:'relative',overflow:'hidden',
                }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.boxShadow=C.shadowLg;}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow=C.shadow;}}
                >
                  <div style={{ position:'absolute',top:0,right:0,width:80,height:80,borderRadius:'0 20px 0 80px',background:`${C.teal}06`,pointerEvents:'none' }}/>
                  <div style={{
                    width:50,height:50,borderRadius:13,
                    background:C.tealSoft,border:`1px solid ${C.tealBorder}`,
                    display:'flex',alignItems:'center',justifyContent:'center',
                    color:C.teal,marginBottom:20,
                  }}>{v.icon}</div>
                  <h3 style={{ fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:18,marginBottom:10 }}>{v.title}</h3>
                  <p style={{ color:C.textDim,fontSize:14,lineHeight:1.75,fontFamily:"'DM Sans',sans-serif" }}>{v.desc}</p>
                  <div style={{ width:28,height:2,background:C.teal,borderRadius:2,marginTop:18 }}/>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>
{/* Personal note */}
<FadeSection delay={0.3}>
  <div style={{
    marginTop: 48, padding: '32px 36px', borderRadius: 20,
    background: C.bgDeep, border: `1px solid rgba(45,180,148,0.2)`,
    boxShadow: C.shadowMd, display: 'flex', gap: 24, alignItems: 'center',
    flexWrap: 'wrap',
  }}>
    <img
      src="eunice-pro.jpeg"
      alt="Eunice"
      style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', objectPosition: 'top', border: `2px solid ${C.teal}`, flexShrink: 0 }}
    />
    <div>
      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15.5, lineHeight: 1.8, fontFamily: "'DM Sans',sans-serif", fontStyle: 'italic', margin: '0 0 8px' }}>
        "I want every small business to have a clear, professional place online — and a real person to help when the website needs attention."
      </p>
      <span style={{ color: C.teal, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>— Eunice, Founder of Safibase</span>
    </div>
  </div>
</FadeSection>
      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section className="about-section" style={{ padding:'100px 0', background:C.bg, position:'relative', overflow:'hidden' }}>
        <Orbs/>
        <div className="about-section-inner" style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
          <FadeSection>
            <div style={{ marginBottom:64 }}>
              <span style={{
                display:'inline-block',padding:'5px 16px',borderRadius:20,
                background:C.tealSoft,border:`1px solid ${C.tealBorder}`,
                color:C.teal,fontSize:11,letterSpacing:'0.14em',
                textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",
                fontWeight:600,marginBottom:16,
              }}>              Website services</span>
              <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:'clamp(28px,4vw,42px)',color:C.textDark }}>Practical help for your website</h2>
            </div>
          </FadeSection>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:22 }}>
            {skills.map((group, i) => (
              <FadeSection key={i} delay={i * 0.07}>
                <div style={{
                  padding:'28px',borderRadius:18,
                  background:C.bgCard,border:`1px solid ${C.border}`,
                  boxShadow:C.shadow,
                  transition:'all .28s cubic-bezier(.22,1,.36,1)',
                }}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow=C.shadowMd;}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow=C.shadow;}}
                >
                  <h3 style={{
                    fontFamily:"'DM Sans',sans-serif",fontWeight:600,
                    color:C.textDark,fontSize:13,letterSpacing:'0.08em',
                    textTransform:'uppercase',marginBottom:16,
                  }}>{group.group}</h3>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                    {group.items.map((skill,j) => (
                      <span key={j} style={{
                        padding:'5px 12px',borderRadius:8,
                        background:C.bgAlt,border:`1px solid ${C.border}`,
                        color:C.textMid,fontSize:13,
                        fontFamily:"'DM Sans',sans-serif",
                        transition:'all .18s',cursor:'default',
                      }}
                        onMouseEnter={e=>{e.currentTarget.style.background=C.tealSoft;e.currentTarget.style.color=C.teal;e.currentTarget.style.borderColor=C.tealBorder;}}
                        onMouseLeave={e=>{e.currentTarget.style.background=C.bgAlt;e.currentTarget.style.color=C.textMid;e.currentTarget.style.borderColor=C.border;}}
                      >{skill}</span>
                    ))}
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

    
      {/* ── SOCIAL / CTA ─────────────────────────────────────────────────── */}
      <section className="about-cta" style={{ padding:'100px 48px', background:C.bgDeep, textAlign:'center', position:'relative', overflow:'hidden' }}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div style={{ position:'relative', zIndex:1 }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:'clamp(26px,4vw,46px)',color:'#fff',marginBottom:14,maxWidth:640,margin:'0 auto 14px',lineHeight:1.2 }}>
            Websites that help your business grow.
          </h2>
          <p style={{ color:'rgba(255,255,255,0.45)',fontSize:16,marginBottom:40,fontFamily:"'DM Sans',sans-serif",maxWidth:420,margin:'0 auto 40px',lineHeight:1.75 }}>
            Whether you need a new website, a redesign or ongoing support, let’s talk about what would help your business.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:40 }}>
            <button
              onClick={()=>setPage('start-project')}
              style={{
                padding:'14px 32px',borderRadius:12,background:C.teal,
                color:'#fff',fontWeight:600,border:'none',cursor:'pointer',
                fontSize:15,fontFamily:"'DM Sans',sans-serif",
                display:'inline-flex',alignItems:'center',gap:8,transition:'all .22s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.background=C.tealDark;e.currentTarget.style.transform='translateY(-1px)';}}
              onMouseLeave={e=>{e.currentTarget.style.background=C.teal;e.currentTarget.style.transform='none';}}
            >
              Start a Project <ArrowRight size={15}/>
            </button>
            <button
              onClick={()=>setPage('work')}
              style={{
                padding:'14px 28px',borderRadius:12,
                border:'1.5px solid rgba(255,255,255,0.2)',
                background:'rgba(255,255,255,0.07)',
                color:'rgba(255,255,255,0.8)',
                fontWeight:500,cursor:'pointer',
                fontSize:15,fontFamily:"'DM Sans',sans-serif",transition:'all .22s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.4)';e.currentTarget.style.background='rgba(255,255,255,.12)';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,.2)';e.currentTarget.style.background='rgba(255,255,255,.07)';}}
            >
              View Our Work
            </button>
          </div>

          {/* Social links */}
          <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
            {[
              { href:'https://github.com/EGichuhi', icon:<Github size={16}/>, label:'SafiBase on GitHub' },
              { href:'https://www.linkedin.com/in/eunicegichuhi/', icon:<Linkedin size={16}/>, label:'Eunice on LinkedIn' },
              { href:'mailto:hello@safibase.ca', icon:<Mail size={16}/>, label:'Email SafiBase' },
            ].map((s,i) => (
              <a key={i} href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={s.label}
                style={{
                  width:40,height:40,borderRadius:10,
                  display:'flex',alignItems:'center',justifyContent:'center',
                  background:'rgba(255,255,255,0.07)',
                  border:'1px solid rgba(255,255,255,0.12)',
                  color:'rgba(255,255,255,0.5)',textDecoration:'none',transition:'all .2s',
                }}
                onMouseEnter={e=>{e.currentTarget.style.color=C.teal;e.currentTarget.style.borderColor=C.tealBorder;e.currentTarget.style.background='rgba(45,180,148,0.12)';}}
                onMouseLeave={e=>{e.currentTarget.style.color='rgba(255,255,255,.5)';e.currentTarget.style.borderColor='rgba(255,255,255,.12)';e.currentTarget.style.background='rgba(255,255,255,.07)';}}
              >{s.icon}</a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: WORK & PROJECTS
// ═══════════════════════════════════════════════════════════════════════════════
type PortfolioProject = {
  title: string;
  year: string;
  type: string;
  desc: string;
  image: string;
  technologies: string[];
  link: string;
  category: 'Web' | 'Data' | 'Research';
};

function WorkPage({ setPage }: PageProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [filter, setFilter] = useState('All');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);
  const projects: PortfolioProject[] = [
    {title:'Kaloga Drywall',year:'Published',type:'Business website · portfolio project',desc:'A published website for a drywall business, presenting its services and helping prospective customers take the next step.',image:'kaloga.webp',technologies:['HTML','CSS','JavaScript','Responsive design'],link:'https://egichuhi.github.io/kaloga-drywall/',category:'Web'},
    {title:'Kariuki Socials',year:'Website project',type:'Website · portfolio project',desc:'An editorial-style digital presence for coaching, social content and professional services.',image:'kariukisocial.webp',technologies:['React','Content design','Responsive UI'],link:'https://www.jackiekariuki.ca',category:'Web'},
    {title:'Local Service Website',year:'Concept demonstration',type:'Website concept · clearly labelled',desc:'A concept demonstrating a clear service-business homepage, service information and a direct inquiry path. This is a sample, not client work.',image:'service-web-design.svg',technologies:['Service presentation','Responsive layout','Inquiry flow'],link:'',category:'Web'},
  ];

  const filters = ['All','Web'];
  const visibleProjects = projects.filter(p => p.title !== 'Kaloga Drywall' && (filter === 'All' || p.category === filter));

  return (
    <div style={{background:C.bg,minHeight:'100vh'}}>
      {/* Header band */}
      <header style={{background:C.bgDeep,padding:'120px 0 74px',position:'relative',overflow:'hidden'}}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div className="section-inner work-hero-grid" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1,display:'grid',gap:54,alignItems:'center'}}>
          <div>
          <button onClick={()=>setPage('home')} style={{background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.4)',fontSize:13,fontFamily:"'DM Sans',sans-serif",display:'flex',alignItems:'center',gap:6,marginBottom:28}}>
            <ChevronRight size={13} style={{transform:'rotate(180deg)'}}/> Back to Home
          </button>
          <span style={{display:'inline-block',padding:'5px 16px',borderRadius:20,background:'rgba(102,135,119,0.16)',border:`1px solid ${C.tealBorder}`,color:'#b8c8bd',fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:18}}>Selected Projects</span>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(42px,6vw,72px)',color:'#f8f6f0',marginBottom:18,lineHeight:1.04}}>Digital work, shaped around real needs.</h1>
          <p style={{color:'rgba(255,255,255,0.66)',fontSize:16,fontFamily:"'DM Sans',sans-serif",maxWidth:530,lineHeight:1.8}}>Explore published websites and a clearly labelled concept demonstration. Each project is described plainly, without invented client results or claims.</p>
          <button className="teal-btn" onClick={()=>document.getElementById('project-gallery')?.scrollIntoView({behavior:'smooth'})} style={{marginTop:28,padding:'13px 20px',borderRadius:11}}>Explore selected work <ArrowRight size={15}/></button>
          </div>
          <div className="work-hero-visual" style={{position:'relative',minHeight:330}}>
            <div style={{position:'absolute',inset:'0 28px 28px 0',borderRadius:20,overflow:'hidden',border:'1px solid rgba(255,255,255,.16)',boxShadow:'0 26px 70px rgba(0,0,0,.32)'}}>
              <img src="kaloga.webp" alt="Preview of the Kaloga Drywall website project" fetchPriority="high" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{position:'absolute',right:0,bottom:0,width:'48%',height:150,borderRadius:17,overflow:'hidden',border:'5px solid '+C.bgDeep,boxShadow:'0 20px 50px rgba(0,0,0,.32)'}}>
              <img src="kariukisocial.webp" alt="Preview of the Kariuki Socials website project" loading="lazy" decoding="async" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{position:'absolute',left:-12,bottom:8,padding:'11px 15px',borderRadius:12,background:'#f8f6f0',boxShadow:'0 12px 30px rgba(0,0,0,.2)',font:'600 11px "DM Sans",sans-serif',color:C.textDark,display:'flex',alignItems:'center',gap:8}}><span style={{width:8,height:8,borderRadius:'50%',background:C.teal}}/>Website and digital projects</div>
          </div>
        </div>
      </header>

      <main className="section-inner" style={{maxWidth:1250,margin:'0 auto',paddingTop:76,paddingBottom:90}}>
      {/* Projects */}
<div id="project-gallery" style={{display:'flex',alignItems:'end',justifyContent:'space-between',gap:24,flexWrap:'wrap',marginBottom:34}}>
  <div style={{display:'flex',alignItems:'center',gap:16}}>
  <div style={{width:44, height:44, borderRadius:12, background:C.tealSoft, border:`1px solid ${C.tealBorder}`, display:'flex', alignItems:'center', justifyContent:'center'}}>
    <Code2 size={19} color={C.teal}/>
  </div>
  <div>
    <p style={{color:C.teal, fontSize:11, letterSpacing:'0.16em', textTransform:'uppercase', margin:'0 0 2px', fontFamily:"'DM Sans',sans-serif", fontWeight:600}}>The portfolio</p>
    <h2 style={{fontFamily:"'Playfair Display',serif", fontSize:32, color:C.textDark, margin:0}}>Selected work</h2>
  </div>
  </div>
  <div role="group" aria-label="Filter projects" style={{display:'flex',gap:8,flexWrap:'wrap'}}>
    {filters.map(item=><button key={item} type="button" className="work-filter" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item==='All'?'All projects':'Websites'}</button>)}
  </div>
</div>

{/* Featured business website */}
<div style={{display:filter==='All'||filter==='Web'?'block':'none',marginBottom:64}}>
  <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:24}}>
    <span style={{padding:'5px 12px', borderRadius:20, background:C.tealSoft, color:C.teal, fontSize:10, fontWeight:700, letterSpacing:'0.1em',textTransform:'uppercase'}}>
      Website project
    </span>
    <h3 style={{fontFamily:"'Playfair Display',serif", fontSize:24, color:C.textDark, margin:0}}>A closer look</h3>
  </div>

  {projects
    .filter(p => p.title === 'Kaloga Drywall')
    .map(p => (
      <div key={p.title} className="card-hover work-feature-card"
        role="button"
        tabIndex={0}
        aria-label={`View details for ${p.title}`}
        onClick={() => setSelectedProject(p)}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelectedProject(p);}}}
        style={{
          borderRadius:22,
          overflow:'hidden',display:'grid',
          border:`1px solid ${C.border}`,
          background:C.bgCard,
          boxShadow:C.shadow,
          cursor:'pointer',
          maxWidth:1120,
          margin:'0 auto'
        }}>
        <div className="work-visual" style={{position:'relative',minHeight:330,overflow:'hidden',background:C.bgAlt}}>
          <img 
            src={p.image}
            alt={p.title} 
            loading="lazy"
            decoding="async"
            style={{width:'100%', height:'100%', objectFit:'cover',objectPosition:'top',position:'absolute',inset:0}}
          />
          <span style={{position:'absolute',left:18,top:18,padding:'7px 11px',borderRadius:999,background:'rgba(41,39,34,.86)',color:'#f8f6f0',font:'600 10px "DM Sans",sans-serif',letterSpacing:'.06em',textTransform:'uppercase'}}>Published website</span>
        </div>

        <div style={{padding:'clamp(24px,4vw,42px)',display:'flex',flexDirection:'column',justifyContent:'center'}}>
          <span style={{color:C.teal,font:'700 10px "DM Sans",sans-serif',letterSpacing:'.13em',textTransform:'uppercase',marginBottom:12}}>{p.type}</span>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(27px,3vw,40px)',color:C.textDark,lineHeight:1.12,marginBottom:15}}>{p.title}</h3>
          <p style={{color:C.textDim,fontSize:14.5,lineHeight:1.75,marginBottom:22}}>{p.desc}</p>
          <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:24}}>
            {p.technologies.map(t=><span key={t} style={{padding:'6px 10px',borderRadius:8,background:C.bgAlt,color:C.textMid,fontSize:11,fontWeight:600}}>{t}</span>)}
          </div>
          <span style={{color:C.teal,fontWeight:700,fontSize:13,display:'flex',alignItems:'center',gap:7}}>Explore project <ArrowRight size={15}/></span>
        </div>
      </div>
    ))}
</div>

{/* ====================== RESEARCH - EVERYTHING ELSE ====================== */}
<div>
  <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:32}}>
    <h3 style={{fontFamily:"'Playfair Display',serif", fontSize:26, color:C.textDark, margin:0}}>More website work</h3>
  </div>

  <div className="work-card-grid" style={{display:'grid',gap:22}}>
    {visibleProjects
      .map(p => (
        <article key={p.title} className="card-hover"
          style={{
            borderRadius:20,
            overflow:'hidden',
            border:`1px solid ${C.border}`,
            background:C.bgCard,
            boxShadow:C.shadow,
          }}>
          <div style={{position:'relative',aspectRatio:'16/10',overflow:'hidden',background:C.bgAlt}}>
            <img src={p.image} alt={`${p.title} preview`} loading="lazy" decoding="async" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            <div style={{position:'absolute',top:14,left:14,display:'flex',gap:7,flexWrap:'wrap'}}>
              <span style={{padding:'6px 9px',borderRadius:999,background:'rgba(41,39,34,.86)',color:'#f8f6f0',font:'600 10px "DM Sans",sans-serif',textTransform:'uppercase',letterSpacing:'.06em'}}>{p.category==='Web'?'Website':'Concept'}</span>
              <span style={{padding:'6px 9px',borderRadius:999,background:'rgba(248,246,240,.92)',color:C.textMid,font:'600 10px "DM Sans",sans-serif'}}>{p.year}</span>
            </div>
          </div>
          <div style={{padding:'22px 24px 24px'}}>
            <p style={{color:C.teal,fontSize:10,fontWeight:700,letterSpacing:'.09em',textTransform:'uppercase',marginBottom:8}}>{p.type}</p>
            <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:21,marginBottom:9,lineHeight:1.25}}>{p.title}</h3>
            <p style={{color:C.textDim,fontSize:13.5,lineHeight:1.7,marginBottom:16}}>{p.desc}</p>
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:18}}>
              {p.technologies.slice(0,3).map(t=><span key={t} style={{padding:'5px 8px',borderRadius:7,background:C.bgAlt,color:C.textMid,fontSize:10,fontWeight:600}}>{t}</span>)}
            </div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
              <button type="button" onClick={()=>setSelectedProject(p)} style={{display:'inline-flex',alignItems:'center',gap:6,padding:0,border:0,background:'none',color:C.teal,cursor:'pointer',fontSize:12.5,fontWeight:700}}>Project details <ArrowRight size={14}/></button>
              {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.title}`} style={{display:'inline-flex',alignItems:'center',gap:5,color:C.textMid,textDecoration:'none',fontSize:12,fontWeight:600}}>Visit <ExternalLink size={13}/></a>}
            </div>
          </div>
        </article>
      ))}
  </div>
</div>
        <section style={{marginTop:72,padding:'clamp(28px,5vw,52px)',borderRadius:22,background:C.bgDeep,color:C.cream,position:'relative',overflow:'hidden'}}>
          <Orbs variant="dark"/>
          <div style={{position:'relative',zIndex:1,display:'flex',justifyContent:'space-between',alignItems:'center',gap:24,flexWrap:'wrap'}}>
            <div>
              <p style={{color:'#b8c8bd',fontSize:11,fontWeight:700,letterSpacing:'.13em',textTransform:'uppercase',marginBottom:10}}>Have a project in mind?</p>
              <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(27px,4vw,40px)',lineHeight:1.15,maxWidth:650}}>Let’s make your next digital step a practical one.</h2>
            </div>
            <button className="teal-btn" onClick={()=>setPage('start-project')} style={{padding:'15px 22px',borderRadius:11,flexShrink:0}}>Start a project <ArrowRight size={15}/></button>
          </div>
        </section>
      </main>

      {selectedProject && (
        <div className="work-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedProject(null);}} style={{position:'fixed',inset:0,zIndex:500,background:'rgba(28,27,23,.68)',backdropFilter:'blur(8px)',display:'grid',placeItems:'center',padding:20}}>
          <section className="work-modal-panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" style={{background:C.bgCard,maxWidth:740,width:'100%',maxHeight:'90vh',overflowY:'auto',borderRadius:20,boxShadow:C.shadowLg,position:'relative'}}>
            <button ref={closeButtonRef} type="button" aria-label="Close project details" onClick={()=>setSelectedProject(null)} style={{position:'absolute',right:14,top:14,zIndex:1,width:40,height:40,border:0,borderRadius:12,background:'rgba(252,251,248,.94)',color:C.textDark,cursor:'pointer',display:'grid',placeItems:'center'}}><X size={18}/></button>
            <img src={selectedProject.image} alt={`${selectedProject.title} project preview`} style={{display:'block',width:'100%',maxHeight:340,objectFit:'cover',objectPosition:'top',borderRadius:'20px 20px 0 0'}}/>
            <div style={{padding:'clamp(22px,5vw,38px)'}}>
              <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'.1em',textTransform:'uppercase',marginBottom:10}}>{selectedProject.type} · {selectedProject.year}</p>
              <h2 id="project-modal-title" style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(25px,4vw,36px)',color:C.textDark,marginBottom:14}}>{selectedProject.title}</h2>
              <p style={{color:C.textDim,fontSize:14.5,lineHeight:1.75,marginBottom:22}}>{selectedProject.desc}</p>
              <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:24}}>{selectedProject.technologies.map(t=><span key={t} style={{padding:'6px 10px',borderRadius:8,background:C.bgAlt,color:C.textMid,fontSize:11,fontWeight:600}}>{t}</span>)}</div>
              <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
                {selectedProject.link && <a className="teal-btn" href={selectedProject.link} target="_blank" rel="noopener noreferrer" style={{padding:'12px 17px',borderRadius:10,textDecoration:'none'}}>View project <ExternalLink size={14}/></a>}
                <button className="ghost-btn" onClick={()=>{setSelectedProject(null);setPage('start-project');}} style={{padding:'12px 17px',borderRadius:10}}>Discuss a similar project <ArrowRight size={14}/></button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: CONTACT
// ═══════════════════════════════════════════════════════════════════════════════
function InquiryPage({ mode, setPage }: {mode:'contact'|'project'; setPage:PageProps['setPage']}) {
  const isProject = mode === 'project';
  const submittingRef = useRef(false);
  const [form, setForm] = useState({
    name:'',
    business:'',
    email:'',
    phone:'',
    businessType:'',
    service:'',
    currentWebsite:'',
    timeline:'',
    budget:'',
    message:'',
    honeypot:''
  });
  const [status, setStatus] = useState('idle');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;
    if (submittingRef.current) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() ||
      (isProject && (!form.businessType || !form.service))) {
      setStatus('error');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    const additionalDetails = [
      form.phone.trim() && `Phone: ${form.phone.trim()}`,
      isProject && form.businessType && `Business type: ${form.businessType}`,
      isProject && form.currentWebsite.trim() && `Existing website: ${form.currentWebsite.trim()}`,
      isProject && form.timeline && `Desired timeline: ${form.timeline}`,
    ].filter(Boolean);
    const description = [form.message.trim(), ...additionalDetails].join('\n\n');
    const payload = {
      name: form.name.trim(),
      business_name: form.business.trim(),
      email: form.email.trim(),
      service: isProject ? form.service : 'General contact',
      budget: isProject && form.budget ? form.budget : null,
      description,
      submitted_at: new Date().toISOString()
    };

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      let response: Response;

      if (supabaseUrl && supabaseAnonKey) {
        response = await fetch(`${supabaseUrl}/rest/v1/project_inquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseAnonKey,
            Authorization: `Bearer ${supabaseAnonKey}`,
            Prefer: 'return=minimal'
          },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch('https://hook.us2.make.com/ngmp2bfno7rilhc9ozghuop2i4jcqnsx', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(payload)
        });
      }

      if (!response.ok) throw new Error(`Inquiry submission failed: ${response.status}`);

      try {
        const emailResponse = await fetch('https://tight-pine-7611website-inquiry-handler.ewgichuh.workers.dev/', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            ...payload,
            phone: form.phone.trim(),
            business_type: isProject ? form.businessType : '',
            existing_website: isProject ? form.currentWebsite.trim() : '',
            timeline: isProject ? form.timeline : '',
            to_email: 'hello@safibase.ca',
            recipient_email: 'hello@safibase.ca',
            message: description,
            reply_to: payload.email
          })
        });
        const notification = await emailResponse.json() as {success?: boolean; error?: string};
        if (!emailResponse.ok || notification.success !== true) {
          throw new Error(notification.error || `Email delivery failed: ${emailResponse.status}`);
        }
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
        submittingRef.current = false;
        setStatus('email-error');
        return;
      }

      setStatus('sent');
      submittingRef.current = false;
      setForm({name:'',business:'',email:'',phone:'',businessType:'',service:'',currentWebsite:'',timeline:'',budget:'',message:'',honeypot:''});
    } catch (err) {
      console.error(err);
      submittingRef.current = false;
      setStatus('error');
    }
  };
  
  const inp: React.CSSProperties = {width:'100%',borderRadius:10,border:`1.5px solid ${C.borderMed}`,background:'#fff',padding:'13px 16px',color:C.textDark,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',boxSizing:'border-box',transition:'border-color 0.2s'};
  const lbl: React.CSSProperties = {display:'block',color:C.textDim,fontSize:11,letterSpacing:'0.09em',textTransform:'uppercase',marginBottom:8,fontFamily:"'DM Sans',sans-serif",fontWeight:600};
  const pageTitle = isProject ? 'Tell us about your project.' : 'Let’s talk.';
  const pageDescription = isProject
    ? 'Share a few details about your business and what you need. We’ll review your inquiry and follow up by email to discuss next steps.'
    : 'Have a question about SafiBase or our website services? Send a note or email us directly.';

  return (
    <main className={isProject ? 'inquiry-page project-inquiry-page' : 'inquiry-page contact-inquiry-page'} style={{background:C.bg,minHeight:'100vh'}}>
      <div className="contact-hero-band" style={{background:C.bgDeep,padding:'130px 48px 80px',position:'relative',overflow:'hidden'}}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div style={{maxWidth:1100,margin:'0 auto',position:'relative',zIndex:1}}>
          <span style={{display:'inline-block',padding:'5px 16px',borderRadius:20,background:C.tealSoft,border:`1px solid ${C.tealBorder}`,color:C.teal,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>{isProject ? 'Project inquiry' : 'Contact SafiBase'}</span>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(34px,5vw,56px)',color:'#fff',marginBottom:14}}>{pageTitle}</h1>
          <p style={{color:'rgba(255,255,255,0.68)',fontSize:16,fontFamily:"'DM Sans',sans-serif",maxWidth:560,lineHeight:1.75}}>{pageDescription}</p>
        </div>
      </div>
      <div className="contact-content inquiry-content">

        {isProject ? (
          <section className="project-next-steps" aria-label="What happens after you submit">
            <p className="studio-kicker">What happens next</p>
            <ol>
              <li><span>01</span> We review what you share.</li>
              <li><span>02</span> We follow up to discuss your needs.</li>
              <li><span>03</span> We outline a practical scope and quote.</li>
            </ol>
          </section>
        ) : (
          <section className="contact-direct" aria-label="Contact details">
            <div>
              <span className="studio-kicker">Email</span>
              <a href="mailto:hello@safibase.ca">hello@safibase.ca</a>
            </div>
            <div>
              <span className="studio-kicker">Toronto & Greater Toronto Area</span>
              <p>Website design, redesign and support for small businesses.</p>
            </div>
            <div className="contact-social-links">
              <span className="studio-kicker">Connect</span>
              <a href="https://www.linkedin.com/in/eunicegichuhi/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/EGichuhi" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </section>
        )}

        {!isProject && (
          <div className="contact-booking-row">
            <div className="contact-booking">
              <Calendar size={20} color={C.teal} />
              <span style={{ color: C.textDim, fontSize: 15 }}>Prefer to talk directly?</span>
              <a href="https://cal.com/safibase/discovery-call-zoom" target="_blank" rel="noopener noreferrer">
                Book a Discovery Call →
              </a>
            </div>
          </div>
        )}

        <div className="contact-form-panel" style={{
          maxWidth: 680, 
          margin: '0 auto',
          background: '#fff', 
          border: `1.5px solid ${C.borderMed}`, 
          borderRadius: 24, 
          padding: 48, 
          boxShadow: C.shadow 
        }}>
          
          {status === 'sent' ? (
            <div role="status" aria-live="polite" style={{textAlign:'center', padding:'48px 0'}}>
              <div style={{width:68,height:68,borderRadius:'50%',background:C.tealSoft,border:`2px solid ${C.teal}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 22px'}}>
                <CheckCircle size={28} color={C.teal}/>
              </div>
              <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:26,marginBottom:10}}>{isProject ? 'Thanks for telling us about your project.' : 'Thanks for getting in touch.'}</h3>
              <p style={{color:C.textDim,fontFamily:"'DM Sans',sans-serif",fontSize:15}}>{isProject ? 'We’ll review your details and follow up by email to discuss next steps.' : 'Your message has been received. We’ll get back to you by email.'}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:24}}>
              <h2 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:26,margin:'0 0 8px'}}>{isProject ? 'Project details' : 'Send a message'}</h2>
              <p style={{color:C.textDim,fontFamily:"'DM Sans',sans-serif",fontSize:14,lineHeight:1.7,marginTop:-12}}>{isProject ? 'Tell us what you’re looking for. Required fields are marked *.' : 'We’re happy to answer general questions about SafiBase and our services.'}</p>

              {[
                {id:'name', label:'Name', type:'text', placeholder:'Your name', required:true},
                {id:'business', label:'Business Name', type:'text', placeholder:'Your business name', required:false},
                {id:'email', label:'Email Address', type:'email', placeholder:'you@example.com', required:true},
                {id:'phone', label:'Phone Number (optional)', type:'tel', placeholder:'Your phone number', required:false},
              ].filter(field => isProject || field.id === 'name' || field.id === 'email').map(f => (
                <div key={f.id}>
                  <label htmlFor={f.id} style={lbl}>
                    {f.label}{f.required && <span style={{color:C.teal}}> *</span>}
                  </label>
                  <input 
                    id={f.id}
                    name={f.id}
                    autoComplete={f.id === 'name' ? 'name' : f.id === 'business' ? 'organization' : f.id === 'phone' ? 'tel' : 'email'}
                    type={f.type} 
                    minLength={f.id === 'name' ? 2 : undefined}
                    maxLength={f.id === 'name' || f.id === 'business' ? 120 : f.id === 'phone' ? 40 : undefined}
                    placeholder={f.placeholder} 
                    required={f.required}
                    value={form[f.id as keyof typeof form] || ''}
                    onChange={e => setForm({...form, [f.id]: e.target.value})}
                    style={inp}
                    onFocus={e => (e.target.style.borderColor = C.teal)}
                    onBlur={e => (e.target.style.borderColor = C.borderMed)}
                  />
                </div>
              ))}

              {isProject && (
                <>
                  <div>
                    <label htmlFor="businessType" style={lbl}>Business Type <span style={{color:C.teal}}> *</span></label>
                    <select id="businessType" name="businessType" required value={form.businessType} onChange={e=>setForm({...form,businessType:e.target.value})} style={inp}>
                      <option value="">Choose your business type…</option>
                      {['Cleaning business','Contractor or home services','Salon or beauty business','Consultant or independent service','Other local business'].map(option=><option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="service" style={lbl}>Service Required <span style={{color:C.teal}}> *</span></label>
                    <select id="service" name="service" required value={form.service} onChange={e=>setForm({...form,service:e.target.value})} style={inp}>
                      <option value="">Choose a service…</option>
                      {['Website Design','Website Redesign','Website Maintenance','Not Sure'].map(option=><option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="currentWebsite" style={lbl}>Existing Website (optional)</label>
                    <input id="currentWebsite" name="currentWebsite" type="url" maxLength={300} placeholder="https://yourwebsite.com" value={form.currentWebsite} onChange={e=>setForm({...form,currentWebsite:e.target.value})} style={inp} />
                  </div>
                  <div>
                    <label htmlFor="timeline" style={lbl}>Desired Timeline (optional)</label>
                    <select id="timeline" name="timeline" value={form.timeline} onChange={e=>setForm({...form,timeline:e.target.value})} style={inp}>
                      <option value="">Select a timeline…</option>
                      {['As soon as practical','Within 1 month','1–3 months','Flexible'].map(option=><option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" style={lbl}>Budget Range (optional)</label>
                    <input id="budget" name="budget" type="text" maxLength={120} placeholder="Share a preferred range or leave blank" value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} style={inp} />
                  </div>
                  <div className="inquiry-honeypot" aria-hidden="true">
                    <label htmlFor="honeypot">Leave this field empty</label>
                    <input id="honeypot" type="text" name="honeypot" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={e=>setForm({...form,honeypot:e.target.value})}/>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="message" style={lbl}>{isProject ? 'Brief Project Description' : 'Message'} <span style={{color:C.teal}}> *</span></label>
                <textarea 
                  id="message"
                  name="message"
                  required 
                  minLength={10}
                  maxLength={isProject ? 4000 : 5000}
                  rows={5} 
                  placeholder={isProject ? 'What would you like your website to help your business do?' : 'How can we help?'}
                  value={form.message} 
                  onChange={e => setForm({...form, message: e.target.value})}
                  style={{...inp, resize:'vertical', minHeight:140}}
                  onFocus={e => (e.target.style.borderColor = C.teal)}
                  onBlur={e => (e.target.style.borderColor = C.borderMed)}
                />
              </div>

              {(status === 'error' || status === 'email-error') && (
                <p role="alert" aria-live="assertive" style={{color:'#e05a5a',fontSize:13,fontFamily:"'DM Sans',sans-serif",background:'#fff0f0',border:'1px solid #f8c0c0',borderRadius:8,padding:'10px 14px',margin:0}}>
                  {status === 'email-error'
                    ? <>Your message was recorded, but we couldn’t confirm the email notification. Please also email <a href="mailto:hello@safibase.ca" style={{color:'inherit',fontWeight:700}}>hello@safibase.ca</a>.</>
                    : <>We couldn’t submit your message. Please try again or email <a href="mailto:hello@safibase.ca" style={{color:'inherit',fontWeight:700}}>hello@safibase.ca</a>.</>}
                </p>
              )}

              <button 
                type="submit" 
                disabled={status==='submitting'} 
                className="teal-btn" 
                style={{padding:'16px',borderRadius:12,fontSize:15,justifyContent:'center',opacity:status==='submitting' ? 0.6 : 1}}
              >
                {status==='submitting' ? 'Sending…' : <>{isProject ? 'Send Project Inquiry' : 'Send Message'} <Send size={16}/></>}
              </button>
            </form>
          )}
        </div>
        <div className="inquiry-crosslink">
          <span>{isProject ? 'Have a general question instead?' : 'Ready to talk about a website project?'}</span>
          <button type="button" className="studio-text-link" onClick={()=>setPage(isProject ? 'contact' : 'start-project')}>
            {isProject ? 'Go to Contact' : 'Start a Project'} <ArrowRight size={15}/>
          </button>
        </div>
      </div>

      
    </main>
  );
}

function ContactPage({ setPage }: PageProps) {
  return <InquiryPage mode="contact" setPage={setPage}/>;
}

function StartProjectPage({ setPage }: PageProps) {
  return <InquiryPage mode="project" setPage={setPage}/>;
}

function pageFromHash(): PageName {
  const route = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  if (route === 'work' || route === 'about' || route === 'contact' || route === 'start-project') return route;
  return 'home';
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState<PageName>(() => pageFromHash());
  const navigate = (target: PageTarget) => {
    const route = target === 'services' ? 'services' : target;
    const nextPage: PageName = target === 'services' ? 'home' : target;
    const nextHash = `#/${route}`;
    if (window.location.hash !== nextHash) window.history.pushState(null, '', nextHash);
    setPage(nextPage);
    if (target === 'services') {
      window.setTimeout(() => document.getElementById('services')?.scrollIntoView({behavior:'smooth'}), 50);
    } else if (page === nextPage) {
      window.scrollTo({top:0, behavior:'smooth'});
    }
  };

  useEffect(() => {
    const syncRoute = () => {
      setPage(pageFromHash());
      if (window.location.hash === '#/services') {
        window.setTimeout(() => document.getElementById('services')?.scrollIntoView({behavior:'smooth'}), 50);
      }
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    syncRoute();
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => { window.scrollTo({top:0, behavior:'instant'}); }, [page]);

  return (
    <>
      <style>{GS}</style>
      <ProgressBar/>
      <Nav page={page} setPage={navigate}/>
      {page==='home'    && <HomePage    setPage={navigate}/>}
      {page==='about'   && <AboutPage   setPage={navigate}/>}
      {page==='work'    && <WorkPage    setPage={navigate}/>}
      {page==='contact' && <ContactPage setPage={navigate}/>}
      {page==='start-project' && <StartProjectPage setPage={navigate}/>}
      <Footer setPage={navigate}/>
    </>
  );
}
