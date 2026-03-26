import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Sectors", href: "#sectors" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const heroStats = [
  { value: "24/7", label: "Response readiness for active assignments" },
  { value: "Survey-led", label: "Technical pricing for systems and installations" },
  { value: "Multi-service", label: "Guarding, executive protection, K9, alarms, and logistics" },
  { value: "Trusted & True", label: "Customer promise carried across every deployment" },
];

const serviceCards = [
  {
    label: "Core Security",
    title: "Guarding Services",
    image: "/media/guard-team.jpg",
    copy:
      "Professional manned guarding, access control, patrols, and event coverage for corporate, residential, institutional, and public environments.",
  },
  {
    label: "Technology",
    title: "Electronic Security",
    image: "/media/alarm-response.jpg",
    copy:
      "CCTV, intruder alarms, electric fencing, access control, and perimeter systems designed around site conditions and operational risk.",
  },
  {
    label: "Executive Detail",
    title: "VIP Protection",
    image: "/media/vip-protection.jpg",
    copy:
      "Executive protection, bodyguard support, covert deployments, and movement planning for sensitive assignments and high-profile clients.",
  },
  {
    label: "Logistics",
    title: "Support Services",
    image: "/media/courier-service.jpg",
    copy:
      "Courier support, secure movement coordination, cash management, alarm response, and specialist deployment for critical operations.",
  },
];

const valuePillars = [
  {
    title: "Reliability",
    copy: "Disciplined deployment planning, supervision, and response structures that keep service levels consistent.",
  },
  {
    title: "Integrity",
    copy: "Professional conduct, accountable operations, and transparent communication across every client relationship.",
  },
  {
    title: "Innovation",
    copy: "Practical security design, site surveys, and modern systems that improve coverage and visibility.",
  },
  {
    title: "Customer Focus",
    copy: "Solutions shaped around client needs, operating conditions, and the realities on the ground.",
  },
];

const sectorCards = [
  {
    title: "Corporate and Commercial",
    copy: "Office buildings, retail centres, warehouses, and business parks that need polished front-of-house security and dependable access management.",
  },
  {
    title: "Residential and Diplomatic",
    copy: "Residences, apartments, and sensitive compounds requiring discreet guarding, alarm response, and perimeter protection.",
  },
  {
    title: "Events and Public Venues",
    copy: "Temporary deployments for conferences, launches, functions, and public-facing operations where crowd control and visibility matter.",
  },
  {
    title: "High-Risk and Specialist",
    copy: "Executive movements, K9 support, undercover coverage, cash movement support, and sensitive assignments with tighter control measures.",
  },
];

const packageCards = [
  {
    title: "Dedicated Guarding Post",
    monthly: "From Ksh. 15,500",
    daily: "Ksh. 1,000",
    hourly: "Ksh. 350",
    copy: "Entry-level client billing for a standard guarding deployment.",
  },
  {
    title: "Senior Guard Lead Post",
    monthly: "From Ksh. 18,000",
    daily: "Ksh. 1,500",
    hourly: "Ksh. 450",
    copy: "Suitable where the assignment needs a more experienced lead presence.",
  },
  {
    title: "CCTV Control Coverage",
    monthly: "From Ksh. 30,000",
    daily: "Ksh. 2,000",
    hourly: "Ksh. 600",
    copy: "Client quotation guide for monitoring, surveillance, and control-room support.",
  },
  {
    title: "Security Officer Deployment",
    monthly: "From Ksh. 30,000",
    daily: "Ksh. 2,000",
    hourly: "Ksh. 700",
    copy: "Recommended for more formal sites, supervisory presence, or higher-risk coverage.",
  },
  {
    title: "K9 Team Deployment",
    monthly: "From Ksh. 38,000",
    daily: "Ksh. 2,500",
    hourly: "Ksh. 450",
    copy: "Specialist dog-and-handler support for deterrence, screening, and targeted response.",
  },
  {
    title: "Executive Protection Detail",
    monthly: "From Ksh. 45,000",
    daily: "Ksh. 1,500",
    hourly: "Ksh. 800",
    copy: "For VIP and VVIP support where discretion, planning, and close protection are required.",
  },
];

const responsePlans = [
  {
    area: "Nairobi, Mombasa, and Kisumu",
    total: "Ksh. 41,500",
    rows: [
      ["Transmitter Rental", "Ksh. 12,500"],
      ["Deposit Fee", "Ksh. 10,000"],
      ["Annual CCK Fee", "Ksh. 8,500"],
      ["Monthly Response Fee", "Ksh. 10,500"],
    ],
  },
  {
    area: "Upcountry",
    total: "Ksh. 37,500",
    rows: [
      ["Transmitter Rental", "Ksh. 12,500"],
      ["Deposit Fee", "Ksh. 10,000"],
      ["Annual CCK Fee", "Ksh. 6,500"],
      ["Monthly Response Fee", "Ksh. 8,500"],
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Brief Us",
    copy: "Share your site, service type, coverage period, and risk profile through the quotation form, email, or WhatsApp.",
  },
  {
    step: "02",
    title: "Survey and Scope",
    copy: "CUDA reviews the assignment, carries out a survey where needed, and recommends the right manpower or systems mix.",
  },
  {
    step: "03",
    title: "Deploy with Confidence",
    copy: "Once approved, the team mobilises with clear supervision, response channels, and reporting expectations.",
  },
];

const galleryItems = [
  { title: "Guarding Team", image: "/media/uniform-team.png" },
  { title: "Executive Support", image: "/media/bodyguard.jpg" },
  { title: "Alarm Response", image: "/media/alarm-response.jpg" },
  { title: "K9 Readiness", image: "/media/k9-service.jpg" },
  { title: "Operations Desk", image: "/media/radio-hero.jpg" },
  { title: "Nairobi Presence", image: "/media/nairobi-skyline.jpg" },
];

const careerPoints = [
  "Valid national ID or recognised identification",
  "Certificate of good conduct or readiness to provide one",
  "Recent CV with contact details and experience history",
  "Relevant academic or professional certificates where applicable",
];

const quoteOptions = [
  "Security Guarding",
  "Event Security",
  "VIP / VVIP Protection",
  "CCTV and Electronic Security",
  "Alarm Response",
  "K9 Services",
  "Courier Services",
  "Cash Management",
  "Access Control and Perimeter Security",
  "Custom Site Survey",
];

function BrandLockup({ light = false, compact = false }) {
  return (
    <div className={`brand-lockup${light ? " light" : ""}${compact ? " compact" : ""}`}>
      <div className="brand-mark">
        <img src="/media/cuda-logo-clean.png" alt="CUDA Security and Logistics logo" />
      </div>
      <div className="brand-copy">
        <strong>CUDA</strong>
        <span>Security & Logistics Services Ltd</span>
      </div>
    </div>
  );
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    service: quoteOptions[0],
    coverage: "Monthly",
    company: "",
    name: "",
    contact: "",
    location: "Nairobi",
    timeline: "",
    details: "",
  });

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", quoteOpen || guideOpen);
    return () => document.body.classList.remove("modal-open");
  }, [guideOpen, quoteOpen]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleQuoteSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(`Customer quotation request: ${form.service}`);
    const body = encodeURIComponent(
      [
        `Service required: ${form.service}`,
        `Coverage model: ${form.coverage}`,
        `Client or company: ${form.company}`,
        `Contact person: ${form.name}`,
        `Phone or email: ${form.contact}`,
        `Project location: ${form.location}`,
        `Preferred timeline: ${form.timeline || "To be advised"}`,
        "",
        "Project brief:",
        form.details,
      ].join("\n"),
    );

    window.location.href = `mailto:info@cudasls.co.ke?subject=${subject}&body=${body}`;
  }

  function closeAllMenus() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      {quoteOpen ? (
        <div className="modal-backdrop" onClick={() => setQuoteOpen(false)}>
          <div
            className="modal-card modal-card-wide"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
          >
            <div className="modal-side">
              <BrandLockup light />
              <p className="eyebrow">Customer Quotation Request</p>
              <h2 id="quote-modal-title">Tell CUDA about your assignment and we will recommend the right deployment.</h2>
              <p>
                This request form is designed for clients and customers. Final quotations depend on service type,
                location, duration, operational scope, and survey findings for technical projects.
              </p>
              <ul className="bullet-list">
                <li>Formal client-facing quotation workflow</li>
                <li>Survey-led pricing for CCTV, alarms, fencing, and access control</li>
                <li>Fast follow-up by email or WhatsApp</li>
              </ul>
            </div>

            <form className="modal-form" onSubmit={handleQuoteSubmit}>
              <label>
                Service required
                <select name="service" value={form.service} onChange={handleChange}>
                  {quoteOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <div className="form-grid">
                <label>
                  Coverage model
                  <select name="coverage" value={form.coverage} onChange={handleChange}>
                    <option>Monthly</option>
                    <option>Daily</option>
                    <option>Hourly</option>
                    <option>Weekend</option>
                    <option>Event-based</option>
                  </select>
                </label>

                <label>
                  Project location
                  <input name="location" value={form.location} onChange={handleChange} placeholder="Nairobi, Kisumu, Mombasa..." />
                </label>
              </div>

              <div className="form-grid">
                <label>
                  Client or company
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Company, estate, venue, or institution" />
                </label>

                <label>
                  Contact person
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
                </label>
              </div>

              <div className="form-grid">
                <label>
                  Phone or email
                  <input name="contact" value={form.contact} onChange={handleChange} placeholder="+254..." />
                </label>

                <label>
                  Timeline
                  <input name="timeline" value={form.timeline} onChange={handleChange} placeholder="Start date, event date, or preferred schedule" />
                </label>
              </div>

              <label>
                Assignment details
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Describe the site, number of guards, event size, technical systems needed, or any special risk considerations."
                />
              </label>

              <div className="button-row">
                <button type="submit" className="btn btn-primary">
                  Send Quote Request
                </button>
                <a className="btn btn-secondary" href="https://wa.me/254725766457" target="_blank" rel="noreferrer">
                  WhatsApp CUDA
                </a>
                <button type="button" className="btn btn-ghost" onClick={() => setQuoteOpen(false)}>
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {guideOpen ? (
        <div className="modal-backdrop" onClick={() => setGuideOpen(false)}>
          <div
            className="modal-card modal-card-guide"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-modal-title"
          >
            <div className="modal-side">
              <BrandLockup light />
              <p className="eyebrow">Client Quotation Guide</p>
              <h2 id="guide-modal-title">Indicative customer pricing from the CUDA quotation profile.</h2>
              <p>
                These figures represent customer billing guidance for common deployments. Final pricing may change
                depending on site risk, hours, staffing mix, travel, and any survey-led technical requirements.
              </p>
              <div className="note-card">
                <strong>Technical services</strong>
                <span>
                  CCTV installations, intruder alarms, access control, and electric fencing should be quoted after a
                  site survey by the technical team.
                </span>
              </div>
            </div>

            <div className="modal-guide-body">
              <div className="package-grid compact-grid">
                {packageCards.map((item) => (
                  <article className="package-card" key={item.title}>
                    <div className="package-head">
                      <h3>{item.title}</h3>
                      <p>{item.copy}</p>
                    </div>
                    <dl className="rate-list">
                      <div>
                        <dt>Monthly</dt>
                        <dd>{item.monthly}</dd>
                      </div>
                      <div>
                        <dt>Daily</dt>
                        <dd>{item.daily}</dd>
                      </div>
                      <div>
                        <dt>Hourly</dt>
                        <dd>{item.hourly}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              <div className="response-grid">
                {responsePlans.map((plan) => (
                  <article className="response-card" key={plan.area}>
                    <div className="response-card-head">
                      <h3>{plan.area}</h3>
                      <strong>{plan.total}</strong>
                    </div>
                    <ul>
                      {plan.rows.map(([label, value]) => (
                        <li key={label}>
                          <span>{label}</span>
                          <strong>{value}</strong>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="button-row">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setGuideOpen(false);
                    setQuoteOpen(true);
                  }}
                >
                  Request a Custom Quote
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setGuideOpen(false)}>
                  Close Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="surface-orb surface-orb-one" />
      <div className="surface-orb surface-orb-two" />

      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>Comprehensive Security Solutions, Trusted & True.</span>
          <div className="topbar-links">
            <a href="mailto:info@cudasls.co.ke">info@cudasls.co.ke</a>
            <span>+254 725 766 457</span>
            <span>+254 705 150 605</span>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="wrap header-inner">
          <a className="brand-home" href="#home" onClick={closeAllMenus}>
            <BrandLockup compact />
          </a>

          <nav className="nav desktop-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
            <button type="button" className="nav-link-button" onClick={() => setGuideOpen(true)}>
              Quotations
            </button>
          </nav>

          <div className="header-actions">
            <button type="button" className="btn btn-primary" onClick={() => setQuoteOpen(true)}>
              Request a Quote
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="mobile-nav">
            <div className="wrap mobile-nav-inner">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={closeAllMenus}>
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                className="mobile-link-button"
                onClick={() => {
                  closeAllMenus();
                  setGuideOpen(true);
                }}
              >
                Quotations
              </button>
              <button
                type="button"
                className="btn btn-primary mobile-cta"
                onClick={() => {
                  closeAllMenus();
                  setQuoteOpen(true);
                }}
              >
                Request a Quote
              </button>
            </div>
          </div>
        ) : null}
      </header>
      <main>
        <section className="hero-section" id="home">
          <div className="hero-pattern" />
          <div className="wrap hero-grid">
            <div className="hero-copy reveal is-visible">
              <p className="eyebrow">Executive Security and Logistics</p>
              <h1>Professional protection and operational support for modern Kenya.</h1>
              <p className="hero-text">
                CUDA Security & Logistics Services Ltd delivers guarding, executive protection, electronic security,
                alarm response, K9 support, and logistics coordination with a disciplined, client-focused approach.
              </p>

              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={() => setQuoteOpen(true)}>
                  Request a Quote
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setGuideOpen(true)}>
                  View Customer Quotations
                </button>
              </div>

              <div className="hero-pillars">
                <span>Reliability</span>
                <span>Integrity</span>
                <span>Innovation</span>
                <span>Customer Focus</span>
              </div>

              <div className="stats-grid">
                {heroStats.map((stat) => (
                  <article className="stat-card" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="hero-image-frame">
                <img src="/media/security-officer.png" alt="CUDA security officer on assignment" />
                <div className="hero-callout">
                  <p>Trusted & True</p>
                  <strong>Client-ready security deployments, supported by field discipline and clear supervision.</strong>
                </div>
              </div>

              <div className="hero-panel">
                <div>
                  <span className="panel-label">Head Office</span>
                  <strong>Nairobi, Kabarnet Gardens</strong>
                </div>
                <div>
                  <span className="panel-label">Key Services</span>
                  <strong>Guarding, alarms, executive protection, logistics, K9</strong>
                </div>
                <div>
                  <span className="panel-label">Best Fit</span>
                  <strong>Institutions, businesses, residences, and events</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">About CUDA</p>
              <h2>A corporate website direction built for trust, clarity, and strong first impressions.</h2>
              <p>
                CUDA is positioned as a disciplined provider of comprehensive security and logistics solutions, serving
                institutions, businesses, residences, and events with professionalism and practical execution.
              </p>
            </div>

            <div className="about-layout">
              <article className="about-panel reveal">
                <BrandLockup />
                <p>
                  The selected direction uses a premium midnight-navy and copper palette because it feels more
                  executive, more secure, and more aligned to decision-makers than brighter or more playful themes.
                </p>
                <div className="mini-contact">
                  <span>info@cudasls.co.ke</span>
                  <span>www.cudasls.co.ke</span>
                </div>
              </article>

              <div className="value-grid">
                {valuePillars.map((item) => (
                  <article className="value-card reveal" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Core Services</p>
              <h2>Integrated service lines arranged for boardroom confidence and easier scanning.</h2>
              <p>
                Each offer is framed as a client solution, not just a list of roles, helping the website speak more
                clearly to customers, procurement teams, and operations managers.
              </p>
            </div>

            <div className="service-grid">
              {serviceCards.map((item) => (
                <article className="service-card reveal" key={item.title}>
                  <img src={item.image} alt={item.title} />
                  <div className="service-card-body">
                    <p className="card-label">{item.label}</p>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark" id="sectors">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Deployment Sectors</p>
              <h2>Security packages shaped around the environments clients actually operate in.</h2>
              <p>
                From commercial sites and residences to public venues and specialist assignments, CUDA can tailor the
                service mix to the operational setting.
              </p>
            </div>

            <div className="sector-grid">
              {sectorCards.map((item) => (
                <article className="sector-card reveal" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="quotations">
          <div className="wrap quotation-layout">
            <div className="quotation-copy reveal">
              <p className="eyebrow">Customer Quotations</p>
              <h2>Quotation language rewritten for clients and customers, not salary expectations.</h2>
              <p>
                The quotation area now presents indicative customer billing for deployments, alarm-response plans, and
                survey-led technical work. It reads like a service guide for customers instead of a payroll schedule.
              </p>
              <div className="button-row">
                <button type="button" className="btn btn-primary" onClick={() => setGuideOpen(true)}>
                  Open Quote Guide
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setQuoteOpen(true)}>
                  Request a Custom Quote
                </button>
              </div>
            </div>

            <div className="quotation-highlight reveal">
              <div className="quote-preview-card">
                <p className="card-label">Indicative Billing</p>
                <h3>Client deployment packages</h3>
                <ul className="quote-preview-list">
                  <li>
                    <span>Dedicated Guarding Post</span>
                    <strong>From Ksh. 15,500 / month</strong>
                  </li>
                  <li>
                    <span>CCTV Control Coverage</span>
                    <strong>From Ksh. 30,000 / month</strong>
                  </li>
                  <li>
                    <span>Executive Protection Detail</span>
                    <strong>From Ksh. 45,000 / month</strong>
                  </li>
                  <li>
                    <span>Alarm Response Plan</span>
                    <strong>From Ksh. 37,500 total</strong>
                  </li>
                </ul>
                <p className="quote-note">
                  Technical installations remain survey-led to protect accuracy and customer confidence.
                </p>
              </div>
            </div>
          </div>

          <div className="wrap package-grid">
            {packageCards.map((item) => (
              <article className="package-card reveal" key={item.title}>
                <div className="package-head">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <dl className="rate-list">
                  <div>
                    <dt>Monthly</dt>
                    <dd>{item.monthly}</dd>
                  </div>
                  <div>
                    <dt>Daily</dt>
                    <dd>{item.daily}</dd>
                  </div>
                  <div>
                    <dt>Hourly</dt>
                    <dd>{item.hourly}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="wrap response-grid">
            {responsePlans.map((plan) => (
              <article className="response-card reveal" key={plan.area}>
                <div className="response-card-head">
                  <h3>{plan.area}</h3>
                  <strong>{plan.total}</strong>
                </div>
                <ul>
                  {plan.rows.map(([label, value]) => (
                    <li key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">How It Works</p>
              <h2>A cleaner path from inquiry to deployment.</h2>
              <p>
                The customer journey is structured to feel formal and reassuring, while keeping it easy for prospects
                to take the next step.
              </p>
            </div>

            <div className="process-grid">
              {processSteps.map((item) => (
                <article className="process-card reveal" key={item.step}>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Visual Proof</p>
              <h2>Operational imagery that reinforces professionalism and field capability.</h2>
              <p>
                Strong visuals help the brand feel established, credible, and ready for serious client engagement.
              </p>
            </div>

            <div className="gallery-grid">
              {galleryItems.map((item) => (
                <article className="gallery-card reveal" key={item.title}>
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-card-body">
                    <h3>{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="careers">
          <div className="wrap careers-layout">
            <div className="careers-copy reveal">
              <p className="eyebrow">Careers</p>
              <h2>Present recruitment professionally without distracting from the client journey.</h2>
              <p>
                CUDA can still invite disciplined candidates for guarding, technical security, logistics support, K9
                handling, and specialist roles while keeping customers as the primary audience.
              </p>
              <a
                className="btn btn-secondary"
                href="mailto:info@cudasls.co.ke?subject=CUDA%20Career%20Application"
              >
                Apply by Email
              </a>
            </div>

            <div className="careers-panel reveal">
              <strong>Basic application requirements</strong>
              <ul className="bullet-list">
                {careerPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="wrap contact-card reveal">
            <div className="contact-copy">
              <p className="eyebrow">Contact CUDA</p>
              <h2>Official channels for inquiries, quotations, site surveys, and deployments.</h2>
              <p>
                CUDA Security & Logistics Services Ltd
                <br />
                Nine Planets Apartment, Suite Plot 4, Kabarnet Gardens, Off Ngong Road, Opposite The Sudan Embassy,
                Nairobi
                <br />
                P.O. BOX 199-00515, Nairobi
              </p>
            </div>

            <div className="contact-grid">
              <a href="mailto:info@cudasls.co.ke">info@cudasls.co.ke</a>
              <a href="https://wa.me/254725766457" target="_blank" rel="noreferrer">
                WhatsApp: +254 725 766 457
              </a>
              <a href="tel:+254725766457">Call: +254 725 766 457</a>
              <a href="tel:+254705150605">Call: +254 705 150 605</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <BrandLockup light compact />
            <p>
              Integrated guarding, executive protection, electronic security, alarm response, K9 services, and
              logistics support tailored to client operations across Kenya.
            </p>
          </div>
          <div>
            <p className="footer-title">Quick Links</p>
            <div className="footer-links">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
              <button type="button" className="footer-link-button" onClick={() => setGuideOpen(true)}>
                Quotations
              </button>
            </div>
          </div>
          <div>
            <p className="footer-title">Contact</p>
            <div className="footer-links">
              <a href="mailto:info@cudasls.co.ke">info@cudasls.co.ke</a>
              <a href="https://www.cudasls.co.ke" target="_blank" rel="noreferrer">
                www.cudasls.co.ke
              </a>
              <span>+254 725 766 457</span>
              <span>+254 705 150 605</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="wrap footer-bottom-inner">
            <span>(c) 2026 CUDA Security & Logistics Services Ltd. All rights reserved.</span>
            <span>Professional protection and logistics support, client-focused and trusted.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
