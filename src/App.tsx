import React, { useEffect, useState, useRef } from 'react';
import {
  Github, Linkedin, Mail, ExternalLink, ChevronDown, X, ArrowRight,
  Briefcase, Code2, Send, MapPin, Calendar,
  Plus, CheckCircle, Layers,
  ChevronRight, Zap, BarChart2, Globe, Menu
} from 'lucide-react';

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
    .nav-links button{color:${C.textMid}!important;text-align:left;padding:12px 14px!important;}
    .menu-button{display:flex!important;}
    .hero-inner{padding:104px 20px 72px!important;}
    .section-inner{padding-left:20px!important;padding-right:20px!important;}
    .service-grid,.audience-grid,.process-grid,.project-grid,.work-card-grid{grid-template-columns:1fr!important;}
    .intro-grid{grid-template-columns:1fr!important;}
    .footer-grid{grid-template-columns:1fr 1fr!important;}
    .featured-work-supporting{grid-template-columns:1fr;}
    .platform-points{grid-template-columns:1fr;}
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
function Nav({ page, setPage, cartCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navLinks = [
    { id:'home', label:'Home' },
    { id:'services', label:'Services' },
    { id:'work', label:'Our Work' },
    { id:'about', label:'About' },
    { id:'contact', label:'Contact' },
  ];
  const navigate = (id:string) => {
    setMenuOpen(false);
    if (id === 'services') {
      setPage('home');
      window.setTimeout(() => document.getElementById('services')?.scrollIntoView({behavior:'smooth'}), 50);
    } else {
      setPage(id);
    }
  };

  return (
    <nav style={{
      position:'fixed',top:0,left:0,right:0,zIndex:300,
      padding: scrolled ? '10px 48px' : '20px 48px',
      display:'flex',alignItems:'center',justifyContent:'space-between',
      background: scrolled ? 'rgba(253,246,238,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px) saturate(1.8)' : 'none',
      borderBottom: scrolled ? `1px solid ${C.border}` : 'none',
      boxShadow: scrolled ? C.shadow : 'none',
      transition:'all 0.35s cubic-bezier(.22,1,.36,1)',
    }}>
      <button onClick={()=>setPage('home')} style={{
        background:'none',border:'none',cursor:'pointer',
        fontFamily:"'Playfair Display',serif",fontSize:22,
        color: scrolled ? C.textDark : '#fff',
        letterSpacing:'0.05em',transition:'color 0.3s',
        fontWeight:700,
      }}>SafiBase</button>

      <button className="menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)} style={{
        alignItems:'center',justifyContent:'center',width:40,height:40,borderRadius:10,
        background:scrolled ? C.bgAlt : 'rgba(255,255,255,0.08)',
        border:`1px solid ${scrolled ? C.border : 'rgba(255,255,255,0.15)'}`,
        color:scrolled ? C.textDark : '#fff',cursor:'pointer'
      }}><Menu size={20}/></button>
      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        {navLinks.map(l => (
          <button key={l.id} onClick={()=>navigate(l.id)} style={{
            background:'none',border:'none',cursor:'pointer',
            color: page===l.id ? C.teal : (scrolled ? C.textMid : 'rgba(255,255,255,0.8)'),
            fontSize:12,letterSpacing:'0.1em',textTransform:'uppercase',
            fontFamily:"'DM Sans',sans-serif",fontWeight:500,
            transition:'all 0.2s',
            borderBottom: page===l.id ? `1.5px solid ${C.teal}` : '1.5px solid transparent',
            paddingBottom:3,
          }}>{l.label}</button>
        ))}
        <button className="teal-btn" onClick={()=>navigate('contact')} style={{padding:'11px 18px',borderRadius:10,fontSize:12}}>Start a Project <ArrowRight size={13}/></button>
      </div>
    </nav>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{background:C.bgDeep,padding:'64px 48px 28px',position:'relative',overflow:'hidden'}}>
      <Orbs variant="dark"/>
      <div style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
        <div className="footer-grid" style={{display:'grid',gap:40,paddingBottom:44}}>
          <div>
            <button onClick={()=>setPage('home')} style={{background:'none',border:'none',cursor:'pointer',fontFamily:"'Playfair Display',serif",fontSize:24,color:'#fff',fontWeight:700,display:'block',marginBottom:12}}>SafiBase</button>
            <p style={{color:'rgba(255,255,255,0.48)',fontSize:13,lineHeight:1.75,maxWidth:300}}>Digital solutions built around small businesses in Toronto and the GTA.</p>
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Explore</p>
            {[
              ['Home','home'],['Our Work','work'],['About','about'],['Contact','contact']
            ].map(([label,id])=><button key={id} onClick={()=>setPage(id)} style={{display:'block',background:'none',border:'none',color:'rgba(255,255,255,0.58)',padding:'5px 0',cursor:'pointer',fontSize:13,fontFamily:"'DM Sans',sans-serif"}}>{label}</button>)}
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Services</p>
            {['Business Websites','Business Automation','Digital Business Systems'].map(label=><button key={label} onClick={()=>setPage('home')} style={{display:'block',background:'none',border:'none',color:'rgba(255,255,255,0.58)',padding:'5px 0',cursor:'pointer',fontSize:13,fontFamily:"'DM Sans',sans-serif",textAlign:'left'}}>{label}</button>)}
          </div>
          <div>
            <p style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:14}}>Contact</p>
            <a href="mailto:eunice.gwanja@gmail.com" style={{color:'rgba(255,255,255,0.58)',fontSize:13,textDecoration:'none'}}>eunice.gwanja@gmail.com</a>
            <div style={{display:'flex',gap:10,marginTop:18}}>
        {[
          {href:'https://github.com/EGichuhi',icon:<Github size={15}/>},
          {href:'https://www.linkedin.com/in/eunicegichuhi/',icon:<Linkedin size={15}/>},
          {href:'mailto:eunice.gwanja@gmail.com',icon:<Mail size={15}/>},
        ].map((s,i) => (
          <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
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
          <div style={{display:'flex',gap:18}}>
            <button onClick={()=>setPage('contact')} style={{background:'none',border:'none',color:'rgba(255,255,255,0.48)',cursor:'pointer',fontSize:12}}>Privacy Policy</button>
            <button onClick={()=>setPage('contact')} style={{background:'none',border:'none',color:'rgba(255,255,255,0.48)',cursor:'pointer',fontSize:12}}>Terms & Conditions</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: HOME
// ═══════════════════════════════════════════════════════════════════════════════
function HomePage({ setPage }) {
  const canvasRef = useRef(null);

  // Animated particle canvas for hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({length: 38}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,220,180,${p.alpha})`;
        ctx.fill();
      });
      // draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i+1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,200,140,${0.08 * (1 - dist/120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  const services = [
    { icon:<Globe size={20}/>, title:'Make your first impression count.', label:'Business Websites', desc:'A useful website makes it easy to understand what you do and what to do next. We shape the structure, content and responsive design around your customers and business goals.', image:'service-web-design.svg', imageAlt:'Custom illustration of a responsive business website displayed on desktop and mobile', items:['Website design and development','Landing pages and redesigns','Mobile-responsive experiences','Contact and inquiry forms'], color:C.cognac },
    { icon:<Zap size={20}/>, title:'Spend less time on repetitive work.', label:'Business Automation', desc:'Connect the steps that slow your day down. Practical workflows can help organize incoming inquiries, appointments and routine follow-ups without adding another complicated tool.', image:'service-automation.svg', imageAlt:'Custom illustration of an inquiry moving through an automated business workflow', items:['Customer inquiry workflows','Booking and appointment processes','Automated notifications','Form and database integrations'], color:C.teal },
    { icon:<Layers size={20}/>, title:'Bring your business information together.', label:'Digital Business Systems', desc:'Keep customer details, activity and useful business information easier to find. We design lightweight systems and dashboards around the way your team already works.', image:'service-business-systems.svg', imageAlt:'Custom illustration of a business dashboard with customer records and analytics', items:['Customer and lead tracking','Business dashboards','Inventory and data organization','Custom reporting systems'], color:C.cognac },
  ];

  const process = [
    { n:'01', title:'Discover', desc:'We start with your business, audience and the friction you want to remove. That gives the project a clear purpose before design or development begins.' },
    { n:'02', title:'Plan',     desc:'Together we agree on the scope, priorities, deliverables and a realistic timeline, then choose an approach that fits your needs.' },
    { n:'03', title:'Build',    desc:'We design, develop and refine the solution in practical steps, sharing progress and gathering your feedback along the way.' },
    { n:'04', title:'Launch',   desc:'Before handoff, we check the experience, prepare the agreed documentation and make sure you know how to use what we built.' },
  ];

  const featuredProjects = [
    {title:'Kaloga Drywall Website',category:'Website · Published project',desc:'A practical business website that brings services and project examples into one clear experience, with a direct route for prospective customers to get in touch.',tech:['HTML','CSS','JavaScript','Responsive design'],image:'kaloga.png',link:'http://www.kalogadrywall.com'},
    {title:'Coaching & Socials Website',category:'Website · Personal project',desc:'An editorial-style digital presence for coaching, social content and professional services, designed to make the offer and next steps easier to explore.',tech:['React','Content design','Responsive UI'],image:'kariukisocial.png',link:'http://www.jackiekariuki.ca'},
    {title:'SafiBase Digital Portfolio',category:'Concept · Product website',desc:'A portfolio concept for presenting services, capabilities and project work in a consistent brand experience.',tech:['React','Vite','Responsive design'],image:'portme.png',link:'#'}
  ];
  const [featuredProject, ...supportingProjects] = featuredProjects;

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{minHeight:'100vh',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',background:C.bgDeep}}>
        {/* Particle canvas */}
        <canvas ref={canvasRef} style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:1,pointerEvents:'none'}}/>
        <GridTexture dark/>
        <Orbs variant="dark"/>

        {/* Animated gradient ring */}
        <div style={{position:'absolute',width:700,height:700,borderRadius:'50%',border:`1px solid ${C.tealBorder}`,top:'50%',left:'50%',transform:'translate(-50%,-50%)',zIndex:0,opacity:.32,animation:'spinSlow 30s linear infinite'}}/>
        <div style={{position:'absolute',width:500,height:500,borderRadius:'50%',border:`1px solid ${C.cognac}25`,top:'50%',left:'50%',transform:'translate(-50%,-50%)',zIndex:0,opacity:.45,animation:'spinSlow 20s linear infinite reverse'}}/>

        <div className="hero-inner" style={{position:'relative',zIndex:2,maxWidth:1250,width:'100%',margin:'0 auto'}}>
          <div className="hero-grid" style={{display:'grid',alignItems:'center',gap:54}}>
          <div>
          {/* Badge */}
          <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'8px 18px',borderRadius:40,border:`1px solid ${C.tealBorder}`,background:'rgba(102,135,119,0.12)',backdropFilter:'blur(10px)',marginBottom:28,animation:'fadeUp .6s ease both'}}>
            <div style={{width:7,height:7,borderRadius:'50%',background:C.teal,boxShadow:`0 0 10px ${C.teal}`,animation:'pulse 2s infinite'}}/>
            <span style={{color:'rgba(255,255,255,0.9)',fontSize:12,letterSpacing:'0.18em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>Digital Solutions Studio · Toronto & GTA</span>
          </div>

          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(42px,5.6vw,72px)',lineHeight:1.06,color:'#fff',marginBottom:22,letterSpacing:'-0.025em',animation:'fadeUp .65s .1s ease both'}}>
            Your business deserves a better digital presence.
          </h1>

          <p style={{color:'rgba(255,255,255,0.72)',fontSize:'clamp(16px,2vw,19px)',maxWidth:610,margin:'0 0 32px',lineHeight:1.8,fontFamily:"'DM Sans',sans-serif",animation:'fadeUp .65s .2s ease both'}}>
            We design professional websites and practical digital systems that help businesses attract customers, simplify everyday operations and grow.
          </p>

          <div style={{display:'flex',gap:14,justifyContent:'flex-start',flexWrap:'wrap',animation:'fadeUp .65s .3s ease both'}}>
            <button className="teal-btn" onClick={()=>setPage('contact')} style={{padding:'15px 34px',borderRadius:12,fontSize:15}}>
              Start a Project <ArrowRight size={16}/>
            </button>
            <button className="ghost-btn" onClick={()=>document.getElementById('services')?.scrollIntoView({behavior:'smooth'})} style={{padding:'15px 34px',borderRadius:12,fontSize:15,color:'rgba(255,255,255,0.8)',border:'1.5px solid rgba(255,255,255,0.2)'}}>
              Explore Our Services
            </button>
          </div>
          </div>
          <div className="hero-showcase" role="img" aria-label="Illustration of connected website, booking, and customer management tools" style={{position:'relative',minHeight:430,animation:'fadeUp .7s .2s ease both'}}>
            <div style={{position:'absolute',inset:'18px 24px 12px 0',border:'1px solid rgba(255,255,255,0.16)',borderRadius:26,background:'linear-gradient(145deg,rgba(255,255,255,0.1),rgba(255,255,255,0.035))',backdropFilter:'blur(16px)',transform:'rotate(-3deg)'}}/>
            <div style={{position:'absolute',inset:'0 0 30px 28px',border:'1px solid rgba(255,255,255,0.18)',borderRadius:24,background:'#f7f5ef',boxShadow:'0 30px 90px rgba(0,0,0,.32)',overflow:'hidden'}}>
              <div style={{height:44,background:'#eeece5',display:'flex',alignItems:'center',gap:7,padding:'0 16px',borderBottom:'1px solid rgba(40,39,34,.08)'}}>
                {['#bd8870','#d3b77b',C.teal].map(color=><span key={color} style={{width:8,height:8,borderRadius:'50%',background:color}}/>)}<span style={{marginLeft:12,font:'11px "DM Sans",sans-serif',color:'#756f65'}}>safibase.studio</span>
              </div>
              <div style={{padding:'22px 24px',display:'grid',gridTemplateColumns:'1fr auto',alignItems:'center',gap:8}}>
                <div><p style={{font:'600 10px "DM Sans",sans-serif',color:C.teal,letterSpacing:'.12em',marginBottom:8}}>BUSINESS WORKSPACE</p><p style={{font:"600 22px 'Playfair Display',serif",color:C.textDark}}>Everything, in one place.</p></div>
                <div style={{width:34,height:34,borderRadius:10,background:C.tealSoft,display:'grid',placeItems:'center',color:C.teal}}><Layers size={17}/></div>
              </div>
              <div style={{padding:'0 24px 22px',display:'grid',gridTemplateColumns:'1.2fr .8fr',gap:12}}>
                <div style={{background:'#fff',border:'1px solid rgba(40,39,34,.08)',borderRadius:15,padding:16}}>
                  <p style={{font:'600 11px "DM Sans",sans-serif',color:C.textMid,marginBottom:16}}>Recent activity</p>
                  {['New inquiry','Appointment request','Customer follow-up'].map((label,i)=><div key={label} style={{display:'flex',alignItems:'center',gap:9,marginBottom:13}}>
                    <span style={{width:25,height:25,borderRadius:8,background:i===1?C.cognacSoft:C.tealSoft,color:i===1?C.cognac:C.teal,display:'grid',placeItems:'center'}}>{i===1?<Calendar size={12}/>:<CheckCircle size={12}/>}</span>
                    <span style={{font:'11px "DM Sans",sans-serif',color:C.textMid}}>{label}</span>
                  </div>)}
                </div>
                <div style={{background:'#fff',border:'1px solid rgba(40,39,34,.08)',borderRadius:15,padding:16}}>
                  <p style={{font:'600 11px "DM Sans",sans-serif',color:C.textMid,marginBottom:12}}>Your tools</p>
                  {[['Website',C.teal],['Bookings',C.cognac],['Customers','#7e8278']].map(([label,color])=><div key={label} style={{display:'flex',alignItems:'center',gap:8,padding:'9px 0',borderBottom:'1px solid rgba(40,39,34,.06)'}}>
                    <span style={{width:7,height:7,borderRadius:'50%',background:color}}/><span style={{font:'11px "DM Sans",sans-serif',color:C.textMid}}>{label}</span><ArrowRight size={11} color={C.textDim} style={{marginLeft:'auto'}}/>
                  </div>)}
                </div>
              </div>
              <div style={{margin:'0 24px',borderRadius:13,background:C.bgAlt,padding:'12px 15px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{font:'11px "DM Sans",sans-serif',color:C.textMid}}>A connected digital foundation</span><span style={{font:'600 10px "DM Sans",sans-serif',color:C.teal}}>BUILT AROUND YOU</span>
              </div>
            </div>
            <div className="hero-float-card" style={{position:'absolute',right:-5,bottom:0,padding:'14px 18px',borderRadius:15,background:'#fff',boxShadow:'0 18px 50px rgba(0,0,0,.2)',display:'flex',alignItems:'center',gap:11}}>
              <div style={{width:36,height:36,borderRadius:11,background:C.tealSoft,color:C.teal,display:'grid',placeItems:'center'}}><Zap size={17}/></div>
              <div><p style={{font:'600 12px "DM Sans",sans-serif',color:C.textDark}}>Less busywork</p><p style={{font:'11px "DM Sans",sans-serif',color:C.textDim,marginTop:3}}>More room to grow</p></div>
            </div>
          </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{position:'absolute',bottom:32,left:'50%',transform:'translateX(-50%)',zIndex:2,display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <span style={{fontSize:10,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",color:'rgba(255,255,255,0.3)'}}>Scroll</span>
          <div style={{width:28,height:28,borderRadius:'50%',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.12)',display:'flex',alignItems:'center',justifyContent:'center',animation:'bounce 2.2s infinite'}}>
            <ChevronDown size={14} color='rgba(255,255,255,0.5)'/>
          </div>
        </div>
      </section>

{/* ── INTRODUCTION ── */}
<section style={{padding:'110px 0',background:C.bg,position:'relative',overflow:'hidden'}}>
  <Orbs/>
  <div className="section-inner intro-grid" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1,display:'grid',gap:70,alignItems:'center'}}>
    <div>
      <span style={{display:'inline-block',padding:'6px 20px',borderRadius:20,background:C.tealSoft,border:`1px solid ${C.tealBorder}`,color:C.teal,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>A Better Way to Build</span>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(34px,5vw,54px)',color:C.textDark,lineHeight:1.12,marginBottom:22}}>Your business has enough to manage. Your digital tools should make things easier.</h2>
      <p style={{color:C.textDim,fontSize:16,lineHeight:1.82,maxWidth:580}}>Running a business involves managing customers, responding to inquiries, organizing information and keeping operations moving. SafiBase brings design and technology together to create practical solutions that help businesses work more efficiently and present themselves professionally.</p>
      <button className="ghost-btn" onClick={()=>setPage('about')} style={{marginTop:28,padding:'13px 22px',borderRadius:10}}>Discover SafiBase <ArrowRight size={14}/></button>
    </div>
    <div style={{position:'relative',minHeight:390}}>
      <div style={{position:'absolute',inset:'20px 0 0 30px',borderRadius:24,border:`1px solid ${C.borderMed}`,background:C.bgAlt,transform:'rotate(2deg)'}}/>
      <div style={{position:'absolute',inset:'0 24px 28px 0',borderRadius:24,overflow:'hidden',border:`1px solid ${C.border}`,boxShadow:C.shadowLg,background:C.bgCard}}>
        <div style={{height:44,padding:'0 16px',display:'flex',alignItems:'center',gap:7,borderBottom:`1px solid ${C.border}`,background:C.bgCardWarm}}>
          {[C.cognac,C.teal,'#d4b66c'].map(c=> <span key={c} style={{width:8,height:8,borderRadius:'50%',background:c}}/>)}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'135px 1fr',height:'calc(100% - 44px)'}}>
          <div style={{borderRight:`1px solid ${C.border}`,padding:16,background:C.bgCardWarm}}>
            {[44,72,58,82].map((w,i)=><div key={i} style={{width:w,height:8,borderRadius:8,background:i===0?C.teal:`rgba(100,50,20,0.12)`,marginBottom:18}}/>)}
          </div>
          <div style={{padding:22}}>
            <div style={{height:12,width:'58%',borderRadius:8,background:C.textDark,marginBottom:10}}/>
            <div style={{height:8,width:'82%',borderRadius:8,background:C.borderMed,marginBottom:28}}/>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
              {[0,1,2].map(i=><div key={i} style={{height:94,borderRadius:12,border:`1px solid ${C.border}`,background:i===1?C.tealSoft:C.bgCardWarm,padding:12}}>
                <div style={{width:28,height:28,borderRadius:8,background:i===1?C.teal:C.cognacSoft,marginBottom:14}}/>
                <div style={{height:7,width:'70%',borderRadius:7,background:C.borderMed}}/>
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ── SERVICES ── */}
<section id="services" style={{padding:'130px 0', background:C.bg, position:'relative', overflow:'hidden'}}>
  <Orbs/>
  <GridTexture/>
  
  <div className="section-inner" style={{maxWidth:1250, margin:'0 auto', position:'relative', zIndex:1}}>
    <div style={{textAlign:'center', marginBottom:80}}>
      <span style={{display:'inline-block', padding:'6px 20px', borderRadius:20, background:C.tealSoft, border:`1px solid ${C.tealBorder}`, color:C.teal, fontSize:11, letterSpacing:'0.14em', textTransform:'uppercase', fontFamily:"'DM Sans',sans-serif", fontWeight:600, marginBottom:16}}>
        Primary Services
      </span>
      <h2 style={{fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,48px)', color:C.textDark, marginBottom:16}}>Practical solutions for a stronger business</h2>
      <p style={{color:C.textMid, fontSize:16.5, maxWidth:560, margin:'0 auto', fontFamily:"'DM Sans',sans-serif", lineHeight:1.8}}>
        Choose the support you need, or tell us the outcome you want to improve.
      </p>
    </div>

    <div className="service-grid" style={{display:'grid', gap:26}}>
      {services.map((s, i) => (
        <div key={i} className="card-hover" style={{
          padding:0,
          borderRadius:24, 
          background:C.bgCard, 
          border:`1px solid ${C.border}`, 
          boxShadow:C.shadow,
          position:'relative',
          overflow:'hidden'
        }}>
          <div style={{height:220,position:'relative',overflow:'hidden',background:C.bgAlt}}>
            <img src={s.image} alt={s.imageAlt} loading="lazy" decoding="async" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
            <div style={{position:'absolute',left:18,bottom:18,width:46,height:46,borderRadius:14,background:'rgba(252,251,248,.94)',boxShadow:C.shadowMd,display:'flex',alignItems:'center',justifyContent:'center',color:s.color}}>
              {s.icon}
            </div>
          </div>

          <div style={{position:'relative', zIndex:1,padding:'30px 28px 34px'}}>
            <p style={{color:s.color,fontSize:10,fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:9,fontFamily:"'DM Sans',sans-serif"}}>{s.label}</p>
            <h3 style={{fontFamily:"'Playfair Display',serif", color:C.textDark, fontSize:21.5, marginBottom:12}}>{s.title}</h3>
            <p style={{color:C.textDim, fontSize:14.5, lineHeight:1.78}}>{s.desc}</p>
            <ul style={{listStyle:'none',display:'grid',gap:7,margin:'18px 0 0',padding:0}}>
              {s.items.map(item=> <li key={item} style={{display:'flex',alignItems:'center',gap:7,color:C.textMid,fontSize:12.5,fontFamily:"'DM Sans',sans-serif"}}><CheckCircle size={12} color={C.teal}/>{item}</li>)}
            </ul>
            <button onClick={()=>setPage('contact')} style={{marginTop:22,padding:'10px 0',border:'none',background:'none',color:C.teal,cursor:'pointer',fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:13,display:'flex',alignItems:'center',gap:7}}>
              Ask about this service <ArrowRight size={14}/>
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── RIGHT-SIZED TECHNOLOGY ── */}
<section style={{padding:'96px 0',background:C.bgAlt,position:'relative',overflow:'hidden'}}>
  <GridTexture/>
  <div className="section-inner platform-section" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
    <div style={{position:'relative',minHeight:390,borderRadius:24,overflow:'hidden',boxShadow:C.shadowLg}}>
      <img src="webdev.jpg" alt="Laptop and desktop computer at a plant-filled workspace" loading="lazy" decoding="async" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'center 45%'}}/>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(41,39,34,0) 30%,rgba(41,39,34,.76) 100%)'}}/>
      <div style={{position:'absolute',left:24,right:24,bottom:24,color:'#fff'}}>
        <p style={{font:'600 10px "DM Sans",sans-serif',letterSpacing:'.16em',textTransform:'uppercase',color:'#d2ded3',marginBottom:8}}>Built for the way you work</p>
        <p style={{font:"600 clamp(22px,3vw,30px) 'Playfair Display',serif",lineHeight:1.2,maxWidth:420}}>The right technology is the one that makes your work simpler.</p>
      </div>
    </div>
    <div>
      <span style={{display:'inline-block',padding:'6px 16px',borderRadius:20,background:C.cognacSoft,border:`1px solid ${C.cognac}30`,color:C.cognac,fontSize:10,letterSpacing:'.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:700,marginBottom:16}}>A Practical Foundation</span>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(30px,4vw,46px)',lineHeight:1.12,color:C.textDark,marginBottom:18}}>No unnecessary complexity. Just the tools your business needs.</h2>
      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15.5,lineHeight:1.8,color:C.textDim,marginBottom:28}}>Every business works differently. We recommend an approach based on your goals, budget and day-to-day operations, with a focus on solutions that are useful now and manageable later.</p>
      <div className="platform-points">
        {[
          ['Start with the need','Choose features and integrations that solve a real problem.'],
          ['Connect your workflow','Make websites, forms and business tools work together.'],
          ['Keep it maintainable','Build with clear handoff and room to adapt over time.'],
        ].map(([title,desc],i)=>(
          <div key={title} style={{padding:'18px 16px',borderRadius:15,background:C.bgCard,border:`1px solid ${C.border}`}}>
            <span style={{display:'block',color:C.teal,font:'700 10px "DM Sans",sans-serif',letterSpacing:'.1em',marginBottom:10}}>0{i+1}</span>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:C.textDark,marginBottom:7}}>{title}</h3>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,lineHeight:1.65,color:C.textDim}}>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

{/* ── PROCESS ── */}
<section style={{padding:'130px 0', background:C.bgAlt, position:'relative', overflow:'hidden'}}>
  <GridTexture/>
  
  <div className="section-inner" style={{maxWidth:1250, margin:'0 auto', position:'relative', zIndex:1}}>
    <div style={{textAlign:'center', marginBottom:80}}>
      <span style={{display:'inline-block', padding:'6px 20px', borderRadius:20, background:C.cognacSoft, border:`1px solid ${C.cognac}30`, color:C.cognac, fontSize:11, letterSpacing:'0.14em', textTransform:'uppercase', fontFamily:"'DM Sans',sans-serif", fontWeight:600, marginBottom:16}}>
        How It Works
      </span>
      <h2 style={{fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,48px)', color:C.textDark}}>The Process</h2>
    </div>

    <div className="process-grid" style={{display:'grid', gap:26}}>
      {process.map((p, i) => (
        <div key={i} className="card-hover" style={{
          padding:'42px 28px', 
          borderRadius:24, 
          background:C.bgCard, 
          border:`1px solid ${C.border}`, 
          boxShadow:C.shadow,
          position:'relative'
        }}>
          <div style={{
            width:58, height:58, borderRadius:16, 
            background:`linear-gradient(135deg, ${C.teal}, ${C.tealDark})`, 
            display:'flex', alignItems:'center', justifyContent:'center', 
            marginBottom:26, boxShadow:'0 8px 25px rgba(45,180,148,0.35)',
            color:'#fff', fontSize:19, fontWeight:700
          }}>
            {p.n}
          </div>
          <h3 style={{fontFamily:"'Playfair Display',serif", color:C.textDark, fontSize:21, marginBottom:12}}>{p.title}</h3>
          <p style={{color:C.textDim, fontSize:14.5, lineHeight:1.8}}>{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── WHO WE HELP ── */}
<section style={{padding:'110px 0',background:C.bg,position:'relative',overflow:'hidden'}}>
  <Orbs/>
  <div className="section-inner" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
    <div style={{textAlign:'center',marginBottom:48}}>
      <span style={{display:'inline-block',padding:'6px 20px',borderRadius:20,background:C.tealSoft,border:`1px solid ${C.tealBorder}`,color:C.teal,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>Who We Help</span>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(32px,5vw,48px)',color:C.textDark}}>Built for service businesses</h2>
    </div>
    <div className="audience-grid" style={{display:'grid',gap:14}}>
      {[
        ['Home & Cleaning','Make services easy to find, request and book.'],
        ['Contractors','Present projects clearly and capture qualified inquiries.'],
        ['Beauty & Personal Care','Support appointments, services and customer information.'],
        ['Professional Services','Build trust and organize leads or consultations.'],
        ['Startups & Entrepreneurs','Create a clear launch-ready digital foundation.'],
        ['Retail & Small Business','Improve your online presence and everyday operations.']
      ].map(([name,desc],i)=>(
        <div key={name} style={{borderRadius:16,padding:'22px 16px',textAlign:'center',background:C.bgCard,border:`1px solid ${C.border}`,boxShadow:C.shadow}}>
          <div style={{width:38,height:38,borderRadius:'50%',background:i%2?C.cognacSoft:C.tealSoft,color:i%2?C.cognac:C.teal,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 12px'}}>{i%2?<Briefcase size={17}/>:<CheckCircle size={17}/>}</div>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:C.textDark,lineHeight:1.35}}>{name}</p>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11.5,lineHeight:1.55,color:C.textDim,marginTop:8}}>{desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── WHY SAFIBASE ── */}
<section style={{padding:'110px 0',background:C.bgAlt,position:'relative',overflow:'hidden'}}>
  <GridTexture/>
  <div className="section-inner" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:70,alignItems:'start'}}>
      <div>
        <span style={{display:'inline-block',padding:'6px 20px',borderRadius:20,background:C.cognacSoft,border:`1px solid ${C.cognac}30`,color:C.cognac,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>Our Approach</span>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(34px,5vw,52px)',color:C.textDark,lineHeight:1.12}}>Technology should solve problems, not create more of them.</h2>
      </div>
      <p style={{color:C.textDim,fontSize:16,lineHeight:1.85,maxWidth:560,paddingTop:54}}>Good digital solutions begin with understanding the people and processes behind a business. SafiBase combines thoughtful design, technical problem-solving and practical implementation to create solutions that are useful, accessible and aligned with the way you work.</p>
    </div>
    <div className="project-grid" style={{display:'grid',gap:18,marginTop:48}}>
      {[
        ['01','Understand the problem','We take time to understand your goals, customers and existing processes.'],
        ['02','Design with purpose','Every design and feature should serve a clear function.'],
        ['03','Build with intention','We use appropriate technologies to create reliable, maintainable solutions.'],
        ['04','Support your growth','We aim to create a digital foundation that can evolve as your business changes.']
      ].map(([n,title,desc])=>(
        <div key={n} style={{padding:'28px 24px',borderRadius:18,background:C.bgCard,border:`1px solid ${C.border}`,boxShadow:C.shadow}}>
          <span style={{color:C.teal,fontSize:11,fontWeight:700,letterSpacing:'0.12em'}}>{n}</span>
          <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:C.textDark,margin:'12px 0 8px'}}>{title}</h3>
          <p style={{color:C.textDim,fontSize:13,lineHeight:1.7}}>{desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* ── FEATURED WORK ── */}
<section style={{padding:'110px 0',background:C.bgAlt,position:'relative',overflow:'hidden'}}>
  <GridTexture/>
  <div className="section-inner" style={{maxWidth:1250,margin:'0 auto',position:'relative',zIndex:1}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:20,flexWrap:'wrap',marginBottom:42}}>
      <div>
        <span style={{display:'inline-block',padding:'6px 20px',borderRadius:20,background:C.cognacSoft,border:`1px solid ${C.cognac}30`,color:C.cognac,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>Selected Work</span>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(32px,5vw,48px)',color:C.textDark}}>Featured projects</h2>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:15,lineHeight:1.75,color:C.textDim,maxWidth:610,marginTop:12}}>A closer look at selected websites and digital work—each presented with its project context, scope and the tools used to bring it together.</p>
      </div>
      <button className="ghost-btn" onClick={()=>setPage('work')} style={{padding:'12px 20px',borderRadius:10}}>View all work <ArrowRight size={14}/></button>
    </div>
    <article className="card-hover featured-work-card" style={{borderRadius:22,overflow:'hidden',background:C.bgCard,border:`1px solid ${C.border}`,boxShadow:C.shadow}}>
      <div className="featured-work-image" style={{position:'relative',minHeight:410,overflow:'hidden',background:C.bgAlt}}>
        <img src={featuredProject.image} alt={`${featuredProject.title} website preview`} loading="lazy" decoding="async" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
        <span style={{position:'absolute',left:18,top:18,padding:'7px 11px',borderRadius:999,background:'rgba(41,39,34,.86)',color:'#f8f6f0',font:'600 10px "DM Sans",sans-serif',letterSpacing:'.06em',textTransform:'uppercase'}}>Published website</span>
      </div>
      <div style={{padding:'clamp(26px,4vw,48px)',display:'flex',flexDirection:'column',justifyContent:'center'}}>
        <p style={{color:C.teal,fontSize:10,fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',marginBottom:10,fontFamily:"'DM Sans',sans-serif"}}>{featuredProject.category}</p>
        <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:'clamp(27px,3.2vw,40px)',lineHeight:1.14,marginBottom:14}}>{featuredProject.title}</h3>
        <p style={{color:C.textDim,fontSize:14.5,lineHeight:1.8,marginBottom:20}}>{featuredProject.desc}</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:7,marginBottom:24}}>{featuredProject.tech.map(t=><span key={t} style={{padding:'6px 10px',borderRadius:8,background:C.tealSoft,color:C.teal,fontSize:11,fontWeight:600}}>{t}</span>)}</div>
        <a href={featuredProject.link} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:7,color:C.teal,fontSize:13,fontWeight:700,textDecoration:'none'}}>Explore the live project <ExternalLink size={14}/></a>
      </div>
    </article>
    <div className="featured-work-supporting">
      {supportingProjects.map((project)=>(
        <article key={project.title} className="card-hover" style={{borderRadius:20,overflow:'hidden',background:C.bgCard,border:`1px solid ${C.border}`,boxShadow:C.shadow}}>
          <div style={{aspectRatio:'16/9',overflow:'hidden',background:C.bgAlt}}>
            <img src={project.image} alt={`${project.title} project preview`} loading="lazy" decoding="async" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
          </div>
          <div style={{padding:'24px'}}>
            <p style={{color:C.teal,fontSize:10,fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase',marginBottom:8,fontFamily:"'DM Sans',sans-serif"}}>{project.category}</p>
            <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:21,marginBottom:10}}>{project.title}</h3>
            <p style={{color:C.textDim,fontSize:14,lineHeight:1.75,marginBottom:16}}>{project.desc}</p>
            <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:18}}>{project.tech.map(t=><span key={t} style={{padding:'4px 9px',borderRadius:12,background:C.tealSoft,color:C.teal,fontSize:10,fontWeight:600}}>{t}</span>)}</div>
            {project.link !== '#' ? <a href={project.link} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:6,color:C.teal,fontSize:13,fontWeight:600,textDecoration:'none'}}>View project <ExternalLink size={13}/></a> : <span style={{color:C.textDim,fontSize:13}}>Concept demonstration</span>}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

{/* ── FAQ ── */}
<section style={{padding:'110px 0',background:C.bg,position:'relative',overflow:'hidden'}}>
  <GridTexture/>
  <div className="section-inner" style={{maxWidth:900,margin:'0 auto',position:'relative',zIndex:1}}>
    <div style={{textAlign:'center',marginBottom:44}}>
      <span style={{display:'inline-block',padding:'6px 20px',borderRadius:20,background:C.tealSoft,border:`1px solid ${C.tealBorder}`,color:C.teal,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>FAQ</span>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(32px,5vw,48px)',color:C.textDark}}>A few common questions</h2>
    </div>
    {[
      ['What types of businesses do you work with?', 'SafiBase works with small businesses and professional service providers, including cleaning companies, contractors, salons, consultants, startups and local retailers.'],
      ['How much does a website cost?', 'Website pricing depends on the scope, content, features and integrations. Use the project inquiry form to share an estimated budget and requirements.'],
      ['How long does a typical project take?', 'Timing depends on scope and feedback. Discovery helps establish a clear plan and an agreed timeline before work begins.'],
      ['Can you redesign an existing website?', 'Yes. An existing site can be assessed and redesigned or rebuilt while preserving useful content and integrations.'],
      ['Can you integrate booking forms and customer databases?', 'Yes. Booking workflows, form integrations and customer databases can be included where they are appropriate to the project.'],
      ['Do you offer ongoing website support?', 'Ongoing support can be discussed and agreed based on the needs of the website or digital system.'],
      ['What information do you need to get started?', 'Tell us your goals, the service you need, an estimated budget if available and a brief description of the project.']
    ].map(([q,a])=>(
      <details key={q} style={{borderBottom:`1px solid ${C.border}`,padding:'18px 0'}}>
        <summary style={{cursor:'pointer',listStyle:'none',display:'flex',justifyContent:'space-between',alignItems:'center',gap:16,fontFamily:"'Playfair Display',serif",fontSize:19,color:C.textDark}}>
          {q}<Plus size={16} color={C.teal}/>
        </summary>
        <p style={{color:C.textDim,fontSize:14.5,lineHeight:1.75,padding:'14px 36px 4px 0'}}>{a}</p>
      </details>
    ))}
  </div>
</section>

      {/* ── CTA ── */}
      <section style={{padding:'100px 48px',background:C.bgDeep,textAlign:'center',position:'relative',overflow:'hidden'}}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div style={{position:'relative',zIndex:1}}>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(28px,4vw,50px)',color:'#fff',marginBottom:18,maxWidth:680,margin:'0 auto 18px',lineHeight:1.15}}>
            Ready to improve your digital presence?
          </h2>
          <p style={{color:'rgba(255,255,255,0.5)',fontSize:17,marginBottom:40,fontFamily:"'DM Sans',sans-serif",maxWidth:460,margin:'0 auto 40px',lineHeight:1.7}}>
            Tell us what you want to improve. We’ll help clarify the next practical step.
          </p>
          <div style={{display:'flex',justifyContent:'center',gap:12,flexWrap:'wrap'}}>
            <button className="teal-btn" onClick={()=>setPage('contact')} style={{padding:'17px 44px',borderRadius:14,fontSize:16}}>
              Start Your Project <ArrowRight size={17}/>
            </button>
            <button className="ghost-btn" onClick={()=>setPage('contact')} style={{padding:'17px 32px',borderRadius:14,fontSize:16,color:'#fff',border:'1.5px solid rgba(255,255,255,0.24)'}}>Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Intersection-observer fade-up hook ────────────────────────────────────────
function useFadeUp() {
  const ref = useRef(null);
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

function FadeSection({ children, delay = 0 }) {
  const [ref, visible] = useFadeUp();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(28px)',
      transition: `opacity .7s ${delay}s cubic-bezier(.22,1,.36,1), transform .7s ${delay}s cubic-bezier(.22,1,.36,1)`,
    }}>
      {children}
    </div>
  );
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const skills = [
  { group:'Systems & CRM',   items:['Airtable','Make.com','Supabase','HubSpot','CRM Architecture','Workflow Design'] },
  { group:'Automation',      items:['Make.com','Zapier','API Integration','Webhooks','AI Pipelines','No-Code Tools'] },
  { group:'Development',     items:['React','Next.js','JavaScript','HTML/CSS','Lovable','GitHub'] },
  { group:'Data & Science',  items:['Python','MATLAB','SQL','Pandas','NumPy','COMSOL','AutoCAD'] },
];


const values = [
  { icon:<Layers size={20}/>,    title:'Systems over hustle', desc:'The goal is infrastructure that runs without you — not more effort, smarter design.' },
  { icon:<Zap size={20}/>,       title:'Automation first',    desc:'If a task happens more than twice with the same inputs, it should run itself.' },
  { icon:<BarChart2 size={20}/>, title:'Clarity in data',     desc:'You can\'t improve what you can\'t see. Good systems make the right numbers obvious.' },
  { icon:<Globe size={20}/>,     title:'Built to last',       desc:'I document everything, design for handoff, and build things your team can actually maintain.' },
];

// ─────────────────────────────────────────────────────────────────────────────
function AboutPage({ setPage }) {

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* ── HERO BAND ────────────────────────────────────────────────────── */}
      <div style={{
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

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
            {/* Left: text */}
            <div>
              <span style={{
                display:'inline-block',padding:'5px 16px',borderRadius:20,
                background: C.tealSoft, border:`1px solid ${C.tealBorder}`,
                color:C.teal, fontSize:11, letterSpacing:'0.14em',
                textTransform:'uppercase', fontFamily:"'DM Sans',sans-serif",
                fontWeight:600, marginBottom:20,
              }}>About Me</span>

              <h1 style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:'clamp(36px,5.5vw,64px)',
                color:'#fff', lineHeight:1.1, marginBottom:24,
                letterSpacing:'-0.02em',
              }}>
                Hi, I'm Eunice<br/>
                <span style={{
                  background:'linear-gradient(135deg,#2db494,#6ee8cc)',
                  WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
                }}>
                  I build systems that free you.
                </span>
              </h1>

              <p style={{
                color:'rgba(255,255,255,0.58)',fontSize:17,lineHeight:1.85,
                fontFamily:"'DM Sans',sans-serif",marginBottom:36,
              }}>
                Nanotechnology engineer by training. Business systems designer by choice.
                I founded Safibase to give service businesses the infrastructure they
                actually need — so the work runs, even when you're not watching it.
                Based in Toronto, building for founders across North America.
              </p>

              <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <button
                  onClick={()=>setPage('contact')}
                  style={{
                    padding:'13px 28px',borderRadius:11,background:C.teal,
                    color:'#fff',fontWeight:600,border:'none',cursor:'pointer',
                    fontSize:14,fontFamily:"'DM Sans',sans-serif",
                    display:'inline-flex',alignItems:'center',gap:8,transition:'all .22s',
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.tealDark;e.currentTarget.style.transform='translateY(-1px)';}}
                  onMouseLeave={e=>{e.currentTarget.style.background=C.teal;e.currentTarget.style.transform='none';}}
                >
                  Work With Me <ArrowRight size={15}/>
                </button>
              </div>
            </div>

            {/* Right: photo + quick facts */}
            <div style={{ display:'flex', flexDirection:'column', gap:20, alignItems:'center' }}>
              <div style={{ position:'relative' }}>
                <img
                  src="eunice-pro.jpeg"
                  alt="Eunice Gichuhi"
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
                  { icon:<Briefcase size={12}/>, text:'Founder, Safibase' },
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
      <section style={{ padding:'100px 0', background:C.bg, position:'relative', overflow:'hidden' }}>
        <Orbs/>
        <GridTexture/>
        <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:80, alignItems:'start' }}>

            {/* Sticky label side */}
              <FadeSection>
                <div style={{ position:'sticky', top:120 }}>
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
                    From engineering<br/>labs to business<br/>systems.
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
                `I'm Eunice — a Nanotechnology Engineering student at the University of Waterloo who spent years in labs. That kind of work teaches you something most people don't expect: precision isn't just for science. Every system, whether molecular or operational, only works when every variable is understood and controlled.`,

`Working across startups, a telecom giant, and a recycling tech company showed me the same problem everywhere: talented people drowning in spreadsheets, disconnected tools, and processes held together with duct tape. Not for lack of trying — but because no one had built them the right infrastructure.`,

`That's why I started Safibase. "Safi" means clean in Swahili — and clean is exactly what I build. Lean CRM pipelines, automations that run while you sleep, dashboards that make decisions obvious, and websites that convert. For service business owners who are too busy to be stuck doing admin.`,

`Each project is approached as a complete working solution, with clear communication and thoughtful handoff. If you're ready to stop duct-taping your operations together, SafiBase is ready to help.`,].map((para, i) => (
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
      <section style={{ padding:'100px 0', background:C.bgAlt, position:'relative', overflow:'hidden' }}>
        <GridTexture/>
        <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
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
        "I build focused solutions around real business needs — with clear scope,
        reliable execution and practical handoff."
      </p>
      <span style={{ color: C.teal, fontSize: 13, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>— Eunice, Founder of Safibase</span>
    </div>
  </div>
</FadeSection>
      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section style={{ padding:'100px 0', background:C.bg, position:'relative', overflow:'hidden' }}>
        <Orbs/>
        <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 48px', position:'relative', zIndex:1 }}>
          <FadeSection>
            <div style={{ marginBottom:64 }}>
              <span style={{
                display:'inline-block',padding:'5px 16px',borderRadius:20,
                background:C.tealSoft,border:`1px solid ${C.tealBorder}`,
                color:C.teal,fontSize:11,letterSpacing:'0.14em',
                textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",
                fontWeight:600,marginBottom:16,
              }}>Toolkit</span>
              <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:'clamp(28px,4vw,42px)',color:C.textDark }}>Skills & Technologies</h2>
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
      <section style={{ padding:'100px 48px', background:C.bgDeep, textAlign:'center', position:'relative', overflow:'hidden' }}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div style={{ position:'relative', zIndex:1 }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:'clamp(26px,4vw,46px)',color:'#fff',marginBottom:14,maxWidth:640,margin:'0 auto 14px',lineHeight:1.2 }}>
            Let's build something that works.
          </h2>
          <p style={{ color:'rgba(255,255,255,0.45)',fontSize:16,marginBottom:40,fontFamily:"'DM Sans',sans-serif",maxWidth:420,margin:'0 auto 40px',lineHeight:1.75 }}>
            Whether it's a CRM, an automation, a dashboard, or a full website — I'm here for it.
          </p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap', marginBottom:40 }}>
            <button
              onClick={()=>setPage('contact')}
              style={{
                padding:'14px 32px',borderRadius:12,background:C.teal,
                color:'#fff',fontWeight:600,border:'none',cursor:'pointer',
                fontSize:15,fontFamily:"'DM Sans',sans-serif",
                display:'inline-flex',alignItems:'center',gap:8,transition:'all .22s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.background=C.tealDark;e.currentTarget.style.transform='translateY(-1px)';}}
              onMouseLeave={e=>{e.currentTarget.style.background=C.teal;e.currentTarget.style.transform='none';}}
            >
              Book a Discovery Call <ArrowRight size={15}/>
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
              View My Work
            </button>
          </div>

          {/* Social links */}
          <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
            {[
              { href:'https://github.com/EGichuhi', icon:<Github size={16}/> },
              { href:'https://www.linkedin.com/in/eunicegichuhi/', icon:<Linkedin size={16}/> },
              { href:'mailto:eunice.gwanja@gmail.com', icon:<Mail size={16}/> },
            ].map((s,i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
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

function WorkPage({ setPage }) {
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
    {title:'Kaloga Drywall',year:'Published',type:'Business website · portfolio project',desc:'A published website for a drywall business, presenting its services and helping prospective customers take the next step.',image:'kaloga.png',technologies:['HTML','CSS','JavaScript','Responsive design'],link:'https://www.kalogadrywall.com',category:'Web'},
    {title:'Kariuki Socials',year:'Website project',type:'Website · portfolio project',desc:'An editorial-style digital presence for coaching, social content and professional services.',image:'kariukisocial.png',technologies:['React','Content design','Responsive UI'],link:'https://www.jackiekariuki.ca',category:'Web'},
    {title:'Customer Analysis & Product Insights',year:'Independent project',type:'Data analysis · personal project',desc:'An exploratory analysis of customer behavior and product trends, shared as a public code project.',image:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=75',technologies:['Python','Jupyter','Data visualization'],link:'https://github.com/EGichuhi/Customer_data_analysis',category:'Data'},
    {title:'Public Transport Accessibility',year:'Collaborative project',type:'Data project · collaboration',desc:'A collaborative data initiative focused on transport accessibility for people with disabilities in Nairobi.',image:'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=75',technologies:['Python','Git','Data analysis'],link:'https://www.omdena.com/chapter-challenges/enhancing-public-transport-accessibility-for-insivible-disabilities-in-nairobi',category:'Data'},
    {title:'Smart Farming AI Initiative',year:'Collaborative project',type:'Data project · collaboration',desc:'A collaborative exploration of AI for sustainable agriculture in Kano State, Nigeria.',image:'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=75',technologies:['Python','AI','Data analytics'],link:'https://www.omdena.com/chapter-challenges/smart-farming-using-ai-for-sustainable-agriculture-in-kano-state-nigeria',category:'Data'},
    {title:'Upconversion Nanoparticle Research',year:'Research',type:'Academic research',desc:'Research and prototype development exploring core-shell upconversion nanoparticles and NIR-to-visible applications.',image:'labdev.jpg',technologies:['Nanoparticle synthesis','Spectroscopy','MATLAB'],link:'',category:'Research'},
  ];

  const filters = ['All','Web','Data','Research'];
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
          <p style={{color:'rgba(255,255,255,0.66)',fontSize:16,fontFamily:"'DM Sans',sans-serif",maxWidth:530,lineHeight:1.8}}>Explore published website projects, independent data work, collaborations and academic research. Each project is labeled clearly—without overstating client work or results.</p>
          <button className="teal-btn" onClick={()=>document.getElementById('project-gallery')?.scrollIntoView({behavior:'smooth'})} style={{marginTop:28,padding:'13px 20px',borderRadius:11}}>Explore selected work <ArrowRight size={15}/></button>
          </div>
          <div className="work-hero-visual" style={{position:'relative',minHeight:330}}>
            <div style={{position:'absolute',inset:'0 28px 28px 0',borderRadius:20,overflow:'hidden',border:'1px solid rgba(255,255,255,.16)',boxShadow:'0 26px 70px rgba(0,0,0,.32)'}}>
              <img src="kaloga.png" alt="Preview of the Kaloga Drywall website project" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
            </div>
            <div style={{position:'absolute',right:0,bottom:0,width:'48%',height:150,borderRadius:17,overflow:'hidden',border:'5px solid '+C.bgDeep,boxShadow:'0 20px 50px rgba(0,0,0,.32)'}}>
              <img src="kariukisocial.png" alt="Preview of the Kariuki Socials website project" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top'}}/>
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
    {filters.map(item=><button key={item} type="button" className="work-filter" aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item==='All'?'All projects':item==='Web'?'Websites':item==='Data'?'Data projects':'Research'}</button>)}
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
    .map((p, i) => (
      <div key={i} className="card-hover work-feature-card"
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
    <h3 style={{fontFamily:"'Playfair Display',serif", fontSize:26, color:C.textDark, margin:0}}>{filter==='Web'?'More website work':filter==='Data'?'Data projects':filter==='Research'?'Research work':'Other projects'}</h3>
  </div>

  <div className="work-card-grid" style={{display:'grid',gap:22}}>
    {visibleProjects
      .map((p, i) => (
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
              <span style={{padding:'6px 9px',borderRadius:999,background:'rgba(41,39,34,.86)',color:'#f8f6f0',font:'600 10px "DM Sans",sans-serif',textTransform:'uppercase',letterSpacing:'.06em'}}>{p.category==='Web'?'Website':p.category==='Data'?'Data & systems':'Research'}</span>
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
            <button className="teal-btn" onClick={()=>setPage('contact')} style={{padding:'15px 22px',borderRadius:11,flexShrink:0}}>Start a project <ArrowRight size={15}/></button>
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
                <button className="ghost-btn" onClick={()=>{setSelectedProject(null);setPage('contact');}} style={{padding:'12px 17px',borderRadius:10}}>Discuss a similar project <ArrowRight size={14}/></button>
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
function ContactPage() {
  const submittingRef = useRef(false);
  const [form, setForm] = useState({
    name:'',
    business:'',
    email:'',
    service:'',
    budget:'',
    message:'',
    website:''
  });
  const [status, setStatus] = useState('idle');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) return;
    if (submittingRef.current) return;
    if (!form.name.trim() || !form.email.trim() || !form.service || !form.budget || !form.message.trim()) {
      setStatus('error');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    const payload = {
      name: form.name.trim(),
      business_name: form.business.trim(),
      email: form.email.trim(),
      service: form.service,
      budget: form.budget,
      description: form.message.trim(),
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
      setStatus('sent');
      setForm({name:'',business:'',email:'',service:'',budget:'',message:'',website:''});
    } catch (err) {
      console.error(err);
      submittingRef.current = false;
      setStatus('error');
    }
  };
  
  const inp = {width:'100%',borderRadius:10,border:`1.5px solid ${C.borderMed}`,background:'#fff',padding:'13px 16px',color:C.textDark,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',boxSizing:'border-box',transition:'border-color 0.2s'};
  const lbl = {display:'block',color:C.textDim,fontSize:11,letterSpacing:'0.09em',textTransform:'uppercase',marginBottom:8,fontFamily:"'DM Sans',sans-serif",fontWeight:600};

  return (
    <div style={{background:C.bg,minHeight:'100vh'}}>
      <div style={{background:C.bgDeep,padding:'130px 48px 80px',position:'relative',overflow:'hidden'}}>
        <GridTexture dark/>
        <Orbs variant="dark"/>
        <div style={{maxWidth:1100,margin:'0 auto',position:'relative',zIndex:1}}>
          <span style={{display:'inline-block',padding:'5px 16px',borderRadius:20,background:C.tealSoft,border:`1px solid ${C.tealBorder}`,color:C.teal,fontSize:11,letterSpacing:'0.14em',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:16}}>Let's Connect</span>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(34px,5vw,56px)',color:'#fff',marginBottom:14}}>Get in Touch</h1>
          <p style={{color:'rgba(255,255,255,0.5)',fontSize:16,fontFamily:"'DM Sans',sans-serif",maxWidth:480,lineHeight:1.75}}>Ready to bring structure to your business? Let's talk about what a better system could look like for you.</p>
        </div>
      </div>
            {/* Main Content - Stacked Layout */}
      <div style={{maxWidth:1100, margin:'0 auto', padding:'80px 48px'}}>

        {/* Calendly Link - On Top */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 24px',
            borderRadius: 16,
            background: C.bgDeep,
            border: `1.5px solid ${C.borderMed}`,
            boxShadow: C.shadow
          }}>
            <Calendar size={20} color={C.teal} />
            <span style={{ color: C.textDim, fontSize: 15 }}>
              Prefer to talk directly?
            </span>
            <a
              href={"https://cal.com/safibase/discovery-call-zoom"}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: C.teal,
                fontWeight: 600,
                textDecoration: 'none',
                fontFamily: "'DM Sans', sans-serif"
              }}
            >
              Book a Discovery Call →
            </a>
          </div>
        </div>

        {/* Form - Below */}
        <div style={{ 
          maxWidth: 680, 
          margin: '0 auto',
          background: '#fff', 
          border: `1.5px solid ${C.borderMed}`, 
          borderRadius: 24, 
          padding: 48, 
          boxShadow: C.shadow 
        }}>
          
          {status === 'sent' ? (
            <div style={{textAlign:'center', padding:'48px 0'}}>
              <div style={{width:68,height:68,borderRadius:'50%',background:C.tealSoft,border:`2px solid ${C.teal}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 22px'}}>
                <CheckCircle size={28} color={C.teal}/>
              </div>
              <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:26,marginBottom:10}}>Message Sent!</h3>
              <p style={{color:C.textDim,fontFamily:"'DM Sans',sans-serif",fontSize:15}}>Your inquiry has been received.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:24}}>
              <h3 style={{fontFamily:"'Playfair Display',serif",color:C.textDark,fontSize:26,margin:'0 0 8px'}}>Project Inquiry</h3>
              <p style={{color:C.textDim,fontFamily:"'DM Sans',sans-serif",fontSize:14,lineHeight:1.7,marginTop:-12}}>Fields marked with * are required.</p>

              {[
                {id:'name', label:'Full Name', type:'text', placeholder:'Your full name', required:true},
                {id:'business', label:'Business Name', type:'text', placeholder:'Your company or brand', required:false},
                {id:'email', label:'Email Address', type:'email', placeholder:'your@email.com', required:true},
              ].map(f => (
                <div key={f.id}>
                  <label style={lbl}>
                    {f.label}{f.required && <span style={{color:C.teal}}> *</span>}
                  </label>
                  <input 
                    type={f.type} 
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

              <div>
                <label style={lbl}>Type of service required <span style={{color:C.teal}}> *</span></label>
                <select 
                  required
                  value={form.service}
                  onChange={e => setForm({...form, service: e.target.value})}
                  style={{...inp}}
                >
                  <option value="">Select an option…</option>
                  {['Business Website','Business Automation','Digital Business System','Website Redesign','Not Sure — Help Me Decide']
                    .map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label style={lbl}>Estimated budget <span style={{color:C.teal}}> *</span></label>
                <select
                  required
                  value={form.budget}
                  onChange={e => setForm({...form, budget: e.target.value})}
                  style={{...inp}}
                >
                  <option value="">Select a range…</option>
                  {['Under $1,500','$1,500–$3,000','$3,000–$7,500','$7,500–$15,000','Over $15,000','Not sure yet'].map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div style={{position:'absolute',left:-10000,width:1,height:1,overflow:'hidden'}} aria-hidden="true">
                <label>Leave this field empty</label>
                <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>setForm({...form,website:e.target.value})}/>
              </div>

              <div>
                <label style={lbl}>Project description <span style={{color:C.teal}}> *</span></label>
                <textarea 
                  required 
                  rows={5} 
                  placeholder="Describe your business, the problem you want to solve and what a successful result would look like..."
                  value={form.message} 
                  onChange={e => setForm({...form, message: e.target.value})}
                  style={{...inp, resize:'vertical', minHeight:140}}
                  onFocus={e => (e.target.style.borderColor = C.teal)}
                  onBlur={e => (e.target.style.borderColor = C.borderMed)}
                />
              </div>

              {status === 'error' && (
                <p style={{color:'#e05a5a',fontSize:13,fontFamily:"'DM Sans',sans-serif",background:'#fff0f0',border:'1px solid #f8c0c0',borderRadius:8,padding:'10px 14px',margin:0}}>
                  Please complete the required fields and try again. If the problem continues, email hello@safibase.ca.
                </p>
              )}

              <button 
                type="submit" 
                disabled={status==='submitting'} 
                className="teal-btn" 
                style={{padding:'16px',borderRadius:12,fontSize:15,justifyContent:'center',opacity:status==='submitting' ? 0.6 : 1}}
              >
                {status==='submitting' ? 'Sending…' : <>Send Message <Send size={16}/></>}
              </button>
            </form>
          )}
        </div>
      </div>

      
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  useEffect(() => { window.scrollTo({top:0, behavior:'instant'}); }, [page]);
  const cartCount = cart.reduce((s,i) => s + i.qty, 0);

  return (
    <>
      <style>{GS}</style>
      <ProgressBar/>
      <Nav page={page} setPage={setPage} cartCount={cartCount}/>
      {page==='home'    && <HomePage    setPage={setPage}/>}
      {page==='about'   && <AboutPage   setPage={setPage}/>} 
      {page==='work'    && <WorkPage    setPage={setPage}/>}
      {page==='contact' && <ContactPage setPage={setPage}/>}
      <Footer setPage={setPage}/>
    </>
  );
}
