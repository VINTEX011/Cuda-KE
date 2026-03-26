import { useState } from "react";

const serviceCards = [
  {
    title: "Guarding Command",
    copy: "Disciplined guarding, patrols, access control, and event deployments for commercial, residential, and institutional environments.",
    image: "/media/guard-team.jpg",
  },
  {
    title: "Technical Systems",
    copy: "CCTV, alarm systems, electric fencing, access control, and perimeter solutions designed around site risk and operational need.",
    image: "/media/alarm-response.jpg",
  },
  {
    title: "Close Protection",
    copy: "VIP, VVIP, undercover, and executive movement support for high-profile clients and sensitive assignments.",
    image: "/media/vip-protection.jpg",
  },
  {
    title: "Special Operations",
    copy: "K9 response, cash movement support, courier services, and alarm response coordination for critical operations.",
    image: "/media/k9-service.jpg",
  },
];

const quoteCards = [
  ["Dedicated Guarding Post", "From Ksh. 15,500 / month"],
  ["Senior Guard Lead Post", "From Ksh. 18,000 / month"],
  ["CCTV Control Coverage", "From Ksh. 30,000 / month"],
  ["Executive Protection Detail", "From Ksh. 45,000 / month"],
  ["K9 Team Deployment", "From Ksh. 38,000 / month"],
  ["Alarm Response Plan", "From Ksh. 37,500 total"],
];

const sectors = [
  "Corporate and commercial sites",
  "Residential compounds and apartments",
  "Diplomatic and sensitive premises",
  "Events, venues, and public operations",
  "Executive movement and private assignments",
  "Technical survey and installation projects",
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

function Brand() {
  return (
    <div className="o2-brand">
      <div className="o2-brand-mark">
        <img src="/media/cuda-logo-clean.png" alt="CUDA Security and Logistics logo" />
      </div>
      <div>
        <strong>CUDA</strong>
        <span>Security & Logistics Services Ltd</span>
      </div>
    </div>
  );
}

export default function Option2App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [form, setForm] = useState({
    service: quoteOptions[0],
    coverage: "Monthly",
    company: "",
    contact: "",
    location: "Nairobi",
    details: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Customer quotation request: ${form.service}`);
    const body = encodeURIComponent(
      [
        `Service required: ${form.service}`,
        `Coverage model: ${form.coverage}`,
        `Client or company: ${form.company}`,
        `Contact: ${form.contact}`,
        `Location: ${form.location}`,
        "",
        "Project brief:",
        form.details,
      ].join("\n"),
    );

    window.location.href = `mailto:info@cudasls.co.ke?subject=${subject}&body=${body}`;
  }

  return (
    <div className="o2-shell">
      {quoteOpen ? (
        <div className="o2-modal-backdrop" onClick={() => setQuoteOpen(false)}>
          <div
            className="o2-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="o2-quote-title"
          >
            <div className="o2-modal-side">
              <Brand />
              <p className="o2-kicker">Command Charcoal + Signal Orange</p>
              <h2 id="o2-quote-title">Customer quotation request</h2>
              <p>
                This version leans more tactical and operations-focused while keeping the quotation flow client-facing.
              </p>
            </div>

            <form className="o2-modal-form" onSubmit={handleSubmit}>
              <label>
                Service required
                <select name="service" value={form.service} onChange={handleChange}>
                  {quoteOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <div className="o2-form-grid">
                <label>
                  Coverage
                  <select name="coverage" value={form.coverage} onChange={handleChange}>
                    <option>Monthly</option>
                    <option>Daily</option>
                    <option>Hourly</option>
                    <option>Event-based</option>
                  </select>
                </label>

                <label>
                  Location
                  <input name="location" value={form.location} onChange={handleChange} placeholder="Nairobi, Kisumu, Mombasa..." />
                </label>
              </div>

              <div className="o2-form-grid">
                <label>
                  Client or company
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Company or institution" />
                </label>

                <label>
                  Contact
                  <input name="contact" value={form.contact} onChange={handleChange} placeholder="+254..." />
                </label>
              </div>

              <label>
                Project brief
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Describe the assignment, site, timing, or technical systems needed."
                />
              </label>

              <div className="o2-button-row">
                <button type="submit" className="o2-btn o2-btn-primary">
                  Send Request
                </button>
                <button type="button" className="o2-btn o2-btn-ghost" onClick={() => setQuoteOpen(false)}>
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <header className="o2-header">
        <div className="o2-wrap o2-header-inner">
          <Brand />
          <div className="o2-header-actions">
            <span className="o2-link-chip">Standalone Option 2</span>
            <button type="button" className="o2-btn o2-btn-primary" onClick={() => setQuoteOpen(true)}>
              Request Quote
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="o2-hero">
          <div className="o2-wrap o2-hero-grid">
            <div className="o2-hero-copy">
              <p className="o2-kicker">Option 2: Command Charcoal & Signal Orange</p>
              <h1>Sharper, more tactical, and operations-led for decision-makers who want visible control.</h1>
              <p>
                This direction keeps CUDA professional but pushes a stronger command-centre feel, with darker surfaces,
                stronger contrast, and more assertive section framing.
              </p>
              <div className="o2-button-row">
                <button type="button" className="o2-btn o2-btn-primary" onClick={() => setQuoteOpen(true)}>
                  Request a Quote
                </button>
                <a className="o2-btn o2-btn-secondary" href="#quotation-guide">
                  View Quote Guide
                </a>
              </div>
              <div className="o2-stat-strip">
                <div>
                  <strong>24/7</strong>
                  <span>Operational readiness</span>
                </div>
                <div>
                  <strong>Survey-led</strong>
                  <span>Technical quotation model</span>
                </div>
                <div>
                  <strong>Nairobi</strong>
                  <span>Head office base</span>
                </div>
              </div>
            </div>

            <div className="o2-hero-visual">
              <img src="/media/security-officer.png" alt="CUDA security officer" />
              <div className="o2-hero-tag">
                <span>Trusted & True</span>
                <strong>Client quotations presented as deployment packages, not salary tables.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="o2-section">
          <div className="o2-wrap o2-intro-grid">
            <article className="o2-panel">
              <p className="o2-kicker">Why this option works</p>
              <h2>Built for a stronger field-operations impression.</h2>
              <p>
                Option 2 is ideal if you want CUDA to feel more command-driven, more protective, and slightly more
                forceful than the executive corporate direction in Option 1.
              </p>
            </article>

            <article className="o2-panel o2-panel-accent">
              <p className="o2-kicker">Best fit</p>
              <ul>
                <li>Clients who respond to high-visibility security branding</li>
                <li>Operations managers and procurement teams</li>
                <li>Security-led presentations and deployment briefs</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="o2-section o2-section-dark">
          <div className="o2-wrap">
            <div className="o2-section-head">
              <p className="o2-kicker">Core Services</p>
              <h2>Presented like operational capabilities.</h2>
            </div>

            <div className="o2-card-grid">
              {serviceCards.map((card) => (
                <article className="o2-service-card" key={card.title}>
                  <img src={card.image} alt={card.title} />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="o2-section">
          <div className="o2-wrap o2-sector-layout">
            <div className="o2-section-head">
              <p className="o2-kicker">Deployment Sectors</p>
              <h2>Where CUDA can deploy with confidence.</h2>
            </div>
            <div className="o2-sector-grid">
              {sectors.map((sector) => (
                <article className="o2-sector-card" key={sector}>
                  <span />
                  <p>{sector}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="o2-section o2-section-accent" id="quotation-guide">
          <div className="o2-wrap">
            <div className="o2-section-head">
              <p className="o2-kicker">Customer Quotation Guide</p>
              <h2>Client-facing quotation packages from the CUDA profile.</h2>
              <p>
                Technical services such as CCTV installations, access control, alarms, and electric fencing remain
                subject to site survey before final quotation.
              </p>
            </div>

            <div className="o2-quote-grid">
              {quoteCards.map(([label, value]) => (
                <article className="o2-quote-card" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="o2-footer">
        <div className="o2-wrap o2-footer-grid">
          <div>
            <Brand />
            <p>CUDA Security & Logistics Services Ltd</p>
            <p>info@cudasls.co.ke</p>
          </div>
          <div>
            <p>Nine Planets Apartment, Suite Plot 4, Kabarnet Gardens, Off Ngong Road, Nairobi</p>
            <p>+254 725 766 457</p>
            <p>+254 705 150 605</p>
          </div>
          <div className="o2-footer-actions">
            <span className="o2-btn o2-btn-secondary">Standalone Option 2</span>
            <button type="button" className="o2-btn o2-btn-primary" onClick={() => setQuoteOpen(true)}>
              Request Quote
            </button>
          </div>
        </div>
        <div className="o2-wrap o2-footer-bottom">(c) 2026 CUDA Security & Logistics Services Ltd. All rights reserved.</div>
      </footer>
    </div>
  );
}
