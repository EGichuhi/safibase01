import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Workflow,
} from 'lucide-react';
import { useEffect, type CSSProperties } from 'react';

type HomePageProps = {
  setPage: (page: string) => void;
};

const clientPlaceholders = ['Northline Studio', 'Fieldwork Co.', 'Goodkind', 'Koru House', 'Forma Works'];

const services = [
  {
    number: '01',
    title: 'Websites with a point of view.',
    description:
      'A thoughtful website makes your value clear before the first conversation. We bring strategy, content and custom design together to build an experience that feels like your business—and makes the next step easy.',
    image: '/service-web-design.svg',
    imageAlt: 'Responsive website concept shown across desktop and mobile layouts',
    tags: ['Strategy & structure', 'Web design', 'Development', 'Responsive builds'],
    icon: <Code2 size={20} />,
  },
  {
    number: '02',
    title: 'Less admin. Better flow.',
    description:
      'The best automation is the kind you barely notice. We connect forms, bookings, notifications and the tools you already use, so fewer details fall through the cracks.',
    image: '/service-automation.svg',
    imageAlt: 'Illustrated customer inquiry moving through a connected workflow',
    tags: ['Forms & lead capture', 'Bookings', 'Workflow automation', 'Integrations'],
    icon: <Workflow size={20} />,
  },
  {
    number: '03',
    title: 'Useful systems, made personal.',
    description:
      'Bring customer details and day-to-day information into a place your team can actually use. From lightweight CRMs to clear dashboards, every part is shaped around how you work.',
    image: '/service-business-systems.svg',
    imageAlt: 'Business dashboard concept with customer records and performance charts',
    tags: ['CRM & customer tracking', 'Dashboards', 'Data organization', 'Custom tools'],
    icon: <Layers3 size={20} />,
  },
];

const projects = [
  {
    name: 'Kaloga Drywall',
    type: 'Business website · Published',
    image: '/kaloga.png',
    alt: 'Kaloga Drywall website homepage design',
    description:
      'A clear digital home for a local trade business—bringing services, project imagery and a direct quote request into one easy-to-navigate experience.',
    href: 'https://www.kalogadrywall.com',
    label: 'Visit live site',
    className: 'studio-project-feature',
  },
  {
    name: 'Kariuki Socials',
    type: 'Personal brand · Website',
    image: '/kariukisocial.png',
    alt: 'Kariuki Socials website homepage design',
    description:
      'An editorial-led web presence for coaching, community work and professional services.',
    href: 'https://www.jackiekariuki.ca',
    label: 'Visit live site',
    className: '',
  },
  {
    name: 'Connected Business',
    type: 'Interface concept · Studio sample',
    image: '/service-business-systems.svg',
    alt: 'Business dashboard interface concept',
    description:
      'A sample direction for bringing customer activity, day-to-day operations and useful data into one calm workspace.',
    href: '',
    label: 'Concept project',
    className: '',
  },
];

const process = [
  ['01', 'Get to know the business', 'We learn about your customers, goals and the everyday problems the project needs to solve.'],
  ['02', 'Make a clear plan', 'We agree on the scope, priorities, deliverables and a realistic route from idea to launch.'],
  ['03', 'Design and build', 'We shape the experience, build it for real-world use and check in with you at the important moments.'],
  ['04', 'Launch with confidence', 'We test, polish and hand over a solution you can understand and keep moving forward.'],
];

function HomePage({ setPage }: HomePageProps) {
  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.studio-reveal'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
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
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    revealElements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="studio-home">
      <section className="studio-hero">
        <div className="studio-shell studio-hero-copy">
          <div className="studio-eyebrow studio-hero-reveal studio-hero-reveal-one"><span /> Independent digital studio · Toronto & beyond</div>
          <div className="studio-hero-heading">
            <h1 className="studio-hero-reveal studio-hero-reveal-two">Good work deserves a <em>great website.</em></h1>
            <div className="studio-hero-aside studio-hero-reveal studio-hero-reveal-three">
              <p>We design and build digital experiences that help ambitious businesses show up, work smarter and grow with confidence.</p>
              <button className="studio-link-button" onClick={() => setPage('contact')}>
                Tell us what you’re building <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
          <div className="studio-hero-art studio-hero-reveal studio-hero-reveal-four">
            <img
              className="studio-hero-main-image"
              src="/kariukisocial.png"
              alt="Website design project for Kariuki Socials"
              fetchPriority="high"
            />
            <div className="studio-hero-art-label">
              <span>Selected digital work</span>
              <span>01 — 03</span>
            </div>
            <div className="studio-hero-float">
              <img src="/kaloga.png" alt="" />
              <div><span>Made to work beautifully.</span><small>Design · Development · Systems</small></div>
              <ArrowUpRight size={18} />
            </div>
          </div>
          <a className="studio-scroll-cue studio-hero-reveal studio-hero-reveal-five" href="#studio-intro"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </div>
      </section>

      <section className="studio-intro" id="studio-intro">
        <div className="studio-shell studio-intro-grid">
          <div className="studio-reveal studio-reveal-left">
            <p className="studio-kicker">A small studio for big ideas</p>
            <h2>Make your first impression <em>count.</em></h2>
          </div>
          <div className="studio-intro-copy studio-reveal studio-reveal-right">
            <p>
              Your website is often the first place people meet your business. It should make
              what you do easy to understand, show why it matters and guide people toward a
              confident next step.
            </p>
            <p>
              SafiBase brings thoughtful design and practical technology together—from a
              polished website to the simple systems that keep your work moving behind it.
            </p>
            <button className="studio-text-link" onClick={() => setPage('about')}>
              A little about SafiBase <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="studio-client-strip" aria-label="Editable client placeholders">
        <div className="studio-shell">
          <div className="studio-client-heading studio-reveal studio-reveal-up">
            <p className="studio-kicker">Good company makes good work</p>
            <span>Sample names — replace with approved client logos</span>
          </div>
          <div className="studio-client-logos">
            {clientPlaceholders.map((name, index) => (
              <span
                className={`studio-client-name studio-client-${index + 1} studio-reveal studio-reveal-up`}
                style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                key={name}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-services" id="services">
        <div className="studio-shell">
          <div className="studio-section-heading studio-reveal studio-reveal-up">
            <div>
              <p className="studio-kicker">What we do</p>
              <h2>Digital, with <em>purpose.</em></h2>
            </div>
            <p>Good design is more than a nice first look. It connects your brand, your customers and the work that happens every day.</p>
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
                  <p className="studio-kicker">{service.number} / {service.number === '01' ? 'Web design & development' : service.number === '02' ? 'Automation' : 'Digital systems'}</p>
                  <h3>{service.title}</h3>
                  <p className="studio-service-description">{service.description}</p>
                  <ul>
                    {service.tags.map(tag => <li key={tag}><Check size={14} />{tag}</li>)}
                  </ul>
                  <button className="studio-text-link" onClick={() => setPage('contact')}>
                    Explore this service <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-process">
        <div className="studio-shell">
          <div className="studio-process-heading studio-reveal studio-reveal-up">
            <p className="studio-kicker">A clear path from idea to launch</p>
            <h2>Good work comes from <em>good process.</em></h2>
            <p>No mystery, no unnecessary layers. Just a considered process that keeps the work focused and you in the loop.</p>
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

      <section className="studio-work" id="work">
        <div className="studio-shell">
          <div className="studio-section-heading studio-reveal studio-reveal-up">
            <div>
              <p className="studio-kicker">A few things we’ve made</p>
              <h2>Selected <em>work.</em></h2>
            </div>
            <button className="studio-text-link" onClick={() => setPage('work')}>
              View the full portfolio <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="studio-project-grid">
            {projects.map((project, index) => (
              <article
                className={`studio-project ${project.className} studio-reveal studio-reveal-up`}
                style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
                key={project.name}
              >
                <a className="studio-project-image" href={project.href || undefined} target={project.href ? '_blank' : undefined} rel={project.href ? 'noopener noreferrer' : undefined} aria-label={project.href ? `${project.label}: ${project.name}` : undefined}>
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                  <span className="studio-project-open">{project.href ? <ArrowUpRight size={20} /> : 'Concept'}</span>
                </a>
                <div className="studio-project-meta">
                  <div>
                    <p className="studio-kicker">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer">{project.label} <ArrowUpRight size={15} /></a>}
                </div>
                <p className="studio-project-description">{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-fit">
        <div className="studio-shell studio-fit-grid">
          <div className="studio-reveal studio-reveal-left">
            <p className="studio-kicker">Made for people building something</p>
            <h2>Small teams.<br /><em>Big ambition.</em></h2>
          </div>
          <div className="studio-fit-copy studio-reveal studio-reveal-right">
            <p>We work best with people who care about their craft and want their digital presence to reflect it.</p>
            <div className="studio-fit-list">
              {['Local and service businesses', 'Independent professionals', 'Growing teams and startups', 'Community-focused organizations'].map((item, index) => (
                <div
                  className="studio-reveal studio-reveal-up"
                  style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                  key={item}
                >
                  <span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={17} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="studio-contact">
        <div className="studio-shell studio-contact-inner">
          <p className="studio-kicker studio-reveal studio-reveal-up">Have something in mind?</p>
          <h2 className="studio-reveal studio-reveal-up">Let’s make your next<br /><em>move a good one.</em></h2>
          <p className="studio-reveal studio-reveal-up">Tell us what you’re working on. We’ll help you find a thoughtful, practical way forward.</p>
          <button className="studio-reveal studio-reveal-up" onClick={() => setPage('contact')}>Start a conversation <ArrowRight size={17} /></button>
          <span className="studio-contact-mark" aria-hidden="true">S.</span>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
