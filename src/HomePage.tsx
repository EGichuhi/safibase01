import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Code2,
  Paintbrush,
  Wrench,
} from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';

type HomePageProps = {
  setPage: (page: 'home' | 'work' | 'about' | 'contact' | 'start-project' | 'services') => void;
};

const services = [
  {
    number: '01',
    title: 'Website Design & Development',
    audience: 'For businesses starting from scratch.',
    description:
      'Build a professional online home that explains what you do, earns trust and gives customers a clear way to get in touch.',
    image: '/website1.png',
    imageAlt: 'Modern SafiBase website design shown on a laptop',
    icon: <Code2 size={20} />,
    deliverables: ['Custom design', 'Mobile-ready pages', 'Contact forms & basic SEO', 'Launch support'],
  },
  {
    number: '02',
    title: 'Website Redesign',
    audience: 'For businesses ready to improve an existing site.',
    description:
      'Make your current website easier to use, more effective on mobile and better at presenting your services.',
    image: '/website2.png',
    imageAlt: 'Before and after comparison of a redesigned website',
    icon: <Paintbrush size={20} />,
    deliverables: ['Modern visual design', 'Clearer navigation', 'Stronger service pages', 'Usability improvements'],
  },
  {
    number: '03',
    title: 'Website Maintenance & Support',
    audience: 'For businesses that need a reliable website partner.',
    description:
      'Keep your website current and working with practical updates and help when you need a change.',
    image: '/kariukisocial.webp',
    imageAlt: 'Website preview representing ongoing website support',
    icon: <Wrench size={20} />,
    deliverables: ['Content & image updates', 'Link and form checks', 'Minor design changes', 'Ongoing support'],
  },
];

const audiences = [
  'Cleaning companies',
  'Contractors & home services',
  'Salons & beauty businesses',
  'Consultants & local businesses',
];

const projects = [
  {
    name: 'Kaloga Drywall',
    type: 'Published business website',
    image: '/kaloga.webp',
    alt: 'Kaloga Drywall website homepage',
    description: 'A clear website for a drywall business, with structured services and a direct way to request a quote.',
    href: 'https://egichuhi.github.io/kaloga-drywall/',
    label: 'Visit live site',
    capabilities: ['Responsive layout', 'Service structure', 'Quote inquiry'],
  },
  {
    name: 'Kariuki Socials',
    type: 'Live website project',
    image: '/kariukisocial.webp',
    alt: 'Kariuki Socials website homepage',
    description: 'An editorial-style website presenting coaching, community work and professional services with a polished personal brand.',
    href: 'https://www.jackiekariuki.ca',
    label: 'Visit live site',
    capabilities: ['Personal brand', 'Content hierarchy', 'Responsive UI'],
  },
  {
    name: 'Eunice Gichuhi Portfolio',
    type: 'Published personal website',
    image: '/portme.png',
    alt: 'Generated cover preview of the Eunice Gichuhi portfolio website',
    description: 'A personal portfolio presenting professional experience, selected projects and a clear route for visitors to connect.',
    href: 'https://www.eunicegichuhi.site',
    label: 'Visit live site',
    capabilities: ['Portfolio presentation', 'Professional profile', 'Responsive design'],
  },
  {
    name: 'Local Service Website',
    type: 'Concept demonstration',
    image: '/service-web-design.svg',
    alt: 'Concept illustration for a local service business website',
    description: 'A clearly labelled concept showing how a small service business can present its work and guide visitors to an inquiry.',
    href: '',
    label: 'Concept only',
    capabilities: ['Mobile-first layout', 'Service presentation', 'Inquiry flow'],
  },
];

const process = [
  ['01', 'Tell us about your business', 'Share what you do, who you serve and what you want your website to help you achieve.'],
  ['02', 'Discuss your requirements', 'We talk through your needs, priorities, timeline and a practical scope for the work.'],
  ['03', 'Design and develop', 'We create your website and keep you involved as the pages and content take shape.'],
  ['04', 'Review, launch and support', 'We test the site, help launch it and can support updates after it goes live.'],
];

const heroSlides = [
  {
    image: '/hero_iage.png',
    alt: 'SafiBase website design and development workspace',
    eyebrow: 'Website design',
  },
  {
    image: '/website1.png',
    alt: 'Website design and development project preview',
    eyebrow: 'Website development',
  },
  {
    image: '/website2.png',
    alt: 'Website redesign project preview',
    eyebrow: 'Website redesign',
  },
];

const faqs = [
  {
    question: 'How does the process work?',
    answer: 'We start with a conversation about your business and customers, agree on the scope, then design, build and review the website together before launch.',
  },
  {
    question: 'How long does a website take?',
    answer: 'Timing depends on the number of pages, the content available and the features needed. We’ll provide a realistic timeline after discussing your project.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer: 'Yes. We can review what is working, identify what needs improvement and redesign the site around your current business goals.',
  },
  {
    question: 'Do you offer ongoing maintenance?',
    answer: 'Yes. Support can include content and image updates, basic checks, broken-link and form testing, and minor design changes.',
  },
  {
    question: 'How do I get a quote?',
    answer: 'Tell us a little about your business and what you need. We’ll discuss the requirements and provide a quote based on the scope of the project.',
  },
];

function HomePage({ setPage }: HomePageProps) {
  const [heroSlide, setHeroSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused || heroSlides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setHeroSlide(current => (current + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [carouselPaused]);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.studio-reveal'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(element => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    revealElements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollToServices = () => setPage('services');

  return (
    <main className="studio-home">
      <section className="studio-hero">
        <div className="studio-shell studio-hero-copy">
          <div className="studio-eyebrow studio-hero-reveal studio-hero-reveal-one">
            <span /> Website design for Toronto & GTA small businesses
          </div>
          <div className="studio-hero-heading">
            <h1 className="studio-hero-reveal studio-hero-reveal-two">
              A better website. <em>A clearer path to customers.</em>
            </h1>
            <div className="studio-hero-aside studio-hero-reveal studio-hero-reveal-three">
              <p>
                SafiBase designs and maintains professional websites for small businesses in
                Toronto and the GTA. Every project is built to explain your services clearly,
                work well on mobile and make contacting you straightforward.
              </p>
              <div className="studio-hero-actions">
                <button className="studio-button-primary" onClick={() => setPage('start-project')}>
                  Start a Project <ArrowRight size={16} />
                </button>
                <button className="studio-button-secondary" onClick={scrollToServices}>
                  Explore Our Services <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
          <div
            className="studio-hero-art studio-hero-reveal studio-hero-reveal-four"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onFocus={() => setCarouselPaused(true)}
            onBlur={() => setCarouselPaused(false)}
          >
            {heroSlides.map((slide, index) => (
              <img
                key={slide.image}
                className={`studio-hero-main-image${index === heroSlide ? ' is-active' : ''}`}
                src={slide.image}
                alt={index === heroSlide ? slide.alt : ''}
                fetchPriority={index === heroSlide ? 'high' : 'auto'}
              />
            ))}
            <div className="studio-hero-art-label">
              <span>Small-business websites</span>
              <span>Toronto · GTA</span>
            </div>
            <div className="studio-hero-carousel-controls" aria-label="Hero slideshow controls">
              <button
                type="button"
                aria-label="Previous website preview"
                onClick={() => setHeroSlide(current => (current - 1 + heroSlides.length) % heroSlides.length)}
              ><ChevronLeft size={16} /></button>
              <div className="studio-hero-carousel-dots" role="tablist" aria-label="Choose website preview">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    role="tab"
                    aria-label={`Show ${slide.eyebrow}`}
                    aria-selected={index === heroSlide}
                    className={index === heroSlide ? 'is-active' : ''}
                    onClick={() => setHeroSlide(index)}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next website preview"
                onClick={() => setHeroSlide(current => (current + 1) % heroSlides.length)}
              ><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-intro" id="why-safibase">
        <div className="studio-shell">
          <div className="studio-intro-grid">
            <div className="studio-reveal studio-reveal-left">
              <p className="studio-kicker">A better first impression</p>
              <h2>Make it easy to see why customers should <em>choose you.</em></h2>
            </div>
            <div className="studio-intro-copy studio-reveal studio-reveal-right">
              <p>
                A professional website helps your business look credible and gives people a clear
                place to understand your services before they call or visit.
              </p>
              <p>
                We focus on the things that matter day to day: a mobile-friendly experience,
                straightforward service information, and simple ways for customers to make an inquiry.
              </p>
            </div>
          </div>
          <div className="studio-benefit-grid">
            {[
              ['Build credibility', 'Present your business clearly and professionally.'],
              ['Work on every screen', 'Give mobile, tablet and desktop visitors a comfortable experience.'],
              ['Explain your services', 'Help customers quickly understand what you offer.'],
              ['Make inquiries easier', 'Give people a clear next step to contact you.'],
            ].map(([title, description], index) => (
              <article
                className="studio-benefit studio-reveal studio-reveal-up"
                style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                key={title}
              >
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-services" id="services">
        <div className="studio-shell">
          <div className="studio-section-heading studio-reveal studio-reveal-up">
            <div>
              <p className="studio-kicker">How we can help</p>
              <h2>Website services for <em>real business needs.</em></h2>
            </div>
            <p>From a new website to ongoing help, get practical support that fits your business and your customers.</p>
          </div>
          <div className="studio-service-list">
            {services.map((service, index) => (
              <article className={`studio-service-row${index % 2 ? ' studio-service-reverse' : ''}`} key={service.number}>
                <div className={`studio-service-image studio-reveal ${index % 2 ? 'studio-reveal-left' : 'studio-reveal-right'}`}>
                  <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
                  <span className="studio-service-number">{service.number}</span>
                </div>
                <div className={`studio-service-copy studio-reveal ${index % 2 ? 'studio-reveal-right' : 'studio-reveal-left'}`}>
                  <div className="studio-service-icon">{service.icon}</div>
                  <p className="studio-kicker">{service.audience}</p>
                  <h3>{service.title}</h3>
                  <p className="studio-service-description">{service.description}</p>
                  <ul>
                    {service.deliverables.map(item => <li key={item}><Check size={14} />{item}</li>)}
                  </ul>
                  <button className="studio-text-link" onClick={() => setPage('start-project')}>
                    Discuss this service <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-fit" id="who-we-help">
        <div className="studio-shell studio-fit-grid">
          <div className="studio-reveal studio-reveal-left">
            <p className="studio-kicker">Who we help</p>
            <h2>Local businesses, ready to show up <em>online.</em></h2>
          </div>
          <div className="studio-fit-copy studio-reveal studio-reveal-right">
            <p>Whether you need your first website or a better version of the one you have, we’ll keep the work practical and personal.</p>
            <div className="studio-fit-list">
              {audiences.map((item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={17} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="studio-work" id="work">
        <div className="studio-shell">
          <div className="studio-section-heading studio-reveal studio-reveal-up">
            <div>
              <p className="studio-kicker">Our work</p>
              <h2>Websites made with <em>care.</em></h2>
            </div>
            <button className="studio-text-link" onClick={() => setPage('work')}>
              View selected work <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="studio-project-grid">
            {projects.map((project, index) => (
              <article
                className={`studio-project${index === 0 ? ' studio-project-feature' : ''} studio-reveal studio-reveal-up`}
                style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
                key={project.name}
              >
                {project.href ? (
                  <a className="studio-project-image" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.label}: ${project.name}`}>
                    <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                    <span className="studio-project-open"><ArrowUpRight size={20} /></span>
                  </a>
                ) : (
                  <div className="studio-project-image">
                    <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                    <span className="studio-project-open">Concept</span>
                  </div>
                )}
                <div className="studio-project-meta">
                  <div>
                    <p className="studio-kicker">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer">{project.label} <ArrowUpRight size={15} /></a>}
                </div>
                <p className="studio-project-description">{project.description}</p>
                <div className="studio-project-capabilities">
                  {project.capabilities.map(capability => <span key={capability}>{capability}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-process" id="process">
        <div className="studio-shell">
          <div className="studio-process-heading studio-reveal studio-reveal-up">
            <p className="studio-kicker">A clear process</p>
            <h2>From first conversation to <em>launch.</em></h2>
            <p>You’ll know what comes next, what we need from you and how the work is progressing.</p>
          </div>
          <div className="studio-process-grid">
            {process.map(([number, title, description], index) => (
              <article
                className="studio-process-step studio-reveal studio-reveal-up"
                style={{ '--reveal-delay': `${index * 100}ms` } as CSSProperties}
                key={number}
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-about" id="about-safibase">
        <div className="studio-shell studio-about-grid">
          <div className="studio-about-image studio-reveal studio-reveal-left">
            <img src="/eunice-pro.jpeg" alt="Eunice Gichuhi, founder of SafiBase" loading="lazy" decoding="async" />
          </div>
          <div className="studio-about-copy studio-reveal studio-reveal-right">
            <p className="studio-kicker">About SafiBase</p>
            <h2>A thoughtful website partner for <em>small business.</em></h2>
            <p>
              I’m Eunice, founder of SafiBase. I work with small businesses in Toronto and the GTA
              to make their online presence clearer, more professional and easier for customers to use.
            </p>
            <p>
              The process is approachable and practical: understand your business, focus on what
              customers need to know, then build and support a website that does its job.
            </p>
            <button className="studio-text-link" onClick={() => setPage('about')}>
              More about SafiBase <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="studio-faq" id="faq">
        <div className="studio-shell studio-faq-grid">
          <div className="studio-reveal studio-reveal-left">
            <p className="studio-kicker">Questions, answered</p>
            <h2>Good to know before we <em>begin.</em></h2>
          </div>
          <div className="studio-faq-list studio-reveal studio-reveal-right">
            {faqs.map(item => (
              <details key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-contact">
        <div className="studio-shell studio-contact-inner">
          <p className="studio-kicker studio-reveal studio-reveal-up">Ready when you are</p>
          <h2 className="studio-reveal studio-reveal-up">Let’s make your website work <em>harder.</em></h2>
          <p className="studio-reveal studio-reveal-up">Tell us what your business needs. We’ll talk through a practical next step.</p>
          <button className="studio-reveal studio-reveal-up" onClick={() => setPage('start-project')}>
            Start a Project <ArrowRight size={17} />
          </button>
          <span className="studio-contact-mark" aria-hidden="true">S.</span>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
