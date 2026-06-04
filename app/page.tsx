"use client";

import type { FormEvent } from "react";
import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Flame,
  Gauge,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  ThermometerSun,
  Wind
} from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Quote", href: "#quote" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" }
];

const services = [
  {
    title: "Air Conditioning",
    eyebrow: "Install / replacement / maintenance",
    description:
      "We are experts in all things AC. Whether you need a new system, a replacement of your old unit, or a revival of your current unit, our certified technicians can get the cold air flowing quickly and efficiently.",
    icon: Snowflake
  },
  {
    title: "Ductless Systems",
    eyebrow: "Repair / upgrade",
    description:
      "Have a ductless system that needs a little TLC? No problem. Our certified technicians understand the ins and outs of system repair or system upgrade.",
    icon: Wind
  },
  {
    title: "Furnace Service",
    eyebrow: "Installation / repair / replacement",
    description:
      "Let's bring the heat. You need a furnace you can trust and a technician you can trust even more. We handle new installs, repairs, and replacements.",
    icon: Flame
  },
  {
    title: "Duct Cleaning",
    eyebrow: "One-day airflow refresh",
    description:
      "Maybe it is not your AC unit that is the problem. Your ducts may be clogged. Our one-day duct cleaning gets the air flowing again while protecting your AC unit and furnace.",
    icon: Sparkles
  }
];

const reviews = [
  {
    quote:
      "Fast, clear, and genuinely easy to work with. The house felt better the same day.",
    author: "Google review"
  },
  {
    quote:
      "They explained every option without pressure and helped us pick the right fix.",
    author: "Google review"
  },
  {
    quote:
      "Clean install, fair pricing, and a smoother process than we expected.",
    author: "Google review"
  }
];

const processSteps = [
  {
    title: "Start with a call",
    description: "A quick call to establish needs and scope."
  },
  {
    title: "On-site quote",
    description: "A technician visits your home to assess your needs."
  },
  {
    title: "2-3 day turnaround",
    description: "We put you on the schedule quickly."
  },
  {
    title: "160 day guarantee",
    description: "For your satisfaction and peace of mind."
  }
];

const serviceOptions = [
  { value: "new", label: "A new HVAC system", base: 7800 },
  { value: "repair", label: "A repair", base: 475 },
  { value: "replacement", label: "A replacement", base: 6400 }
];

export default function Home() {
  const [serviceNeed, setServiceNeed] = useState(serviceOptions[0].value);
  const [years, setYears] = useState("8");
  const [upgrades, setUpgrades] = useState("1");
  const [quoteGenerated, setQuoteGenerated] = useState(false);
  const [address, setAddress] = useState("");
  const [areaChecked, setAreaChecked] = useState(false);
  const addressInputRef = useRef<HTMLInputElement>(null);

  const estimate = useMemo(() => {
    const selected =
      serviceOptions.find((option) => option.value === serviceNeed) ??
      serviceOptions[0];
    const homeYears = Math.max(0, Number(years) || 0);
    const upgradeCount = Math.max(0, Number(upgrades) || 0);
    const total = selected.base + homeYears * 35 + upgradeCount * 185;
    return {
      low: Math.max(225, Math.round(total * 0.84)),
      high: Math.round(total * 1.16)
    };
  }, [serviceNeed, years, upgrades]);

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuoteGenerated(true);
  }

  function handleAreaSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    checkServiceArea();
  }

  function checkServiceArea() {
    const currentAddress = addressInputRef.current?.value ?? address;
    if (currentAddress.trim()) {
      setAreaChecked(true);
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="logo-link" href="#" aria-label="Aer Homes home">
          <img src="/aerhomes-logo.png" alt="Aer Homes" />
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-action" href="#schedule">
          <PhoneCall aria-hidden="true" size={18} />
          Schedule
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-media"
          src="/aerhomes-hero.png"
          alt="HVAC technician inspecting a modern residential system"
        />
        <div className="hero-content page-shell">
          <p className="eyebrow">Aer Homes HVAC</p>
          <h1 id="hero-title">The smoothest HVAC experience.</h1>
          <p className="hero-copy">
            You deserve a more comfortable home at more affordable prices.
            Let's talk.
          </p>
          <div className="hero-actions" aria-label="Hero actions">
            <a className="button button-primary" href="#schedule">
              Schedule a visit
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a className="button button-secondary" href="#quote">
              Talk with a representative
            </a>
          </div>
        </div>
      </section>

      <section className="review-band" aria-label="Reviews">
        <div className="page-shell review-band-inner">
          <div>
            <p className="eyebrow">5 stars on Google</p>
            <h2>The good reviews keep rolling in.</h2>
          </div>
          <div className="review-strip">
            {reviews.map((review) => (
              <article className="review-card" key={review.quote}>
                <div className="stars" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} aria-hidden="true" size={16} />
                  ))}
                </div>
                <p>{review.quote}</p>
                <span>{review.author}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-shell" id="services">
        <div className="section-heading">
          <p className="eyebrow">What we fix</p>
          <h2>
            An HVAC system that's more efficient, consistent, and cost
            effective.
          </h2>
          <p>
            From air conditioning to duct cleaning, certified technicians keep
            the process clear and the air moving.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon" aria-hidden="true">
                  <Icon size={24} />
                </div>
                <p className="service-eyebrow">{service.eyebrow}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#quote">
                  See pricing
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </article>
            );
          })}
        </div>

        <a className="text-link" href="#schedule">
          Click to see our full service list
          <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>

      <section className="section quote-section" id="quote">
        <div className="page-shell quote-section-inner">
          <div className="section-heading compact">
            <p className="eyebrow">Quote generator</p>
            <h2>Get an idea without speaking to anyone.</h2>
          </div>

          <div className="quote-layout">
            <form className="quote-panel" onSubmit={handleQuoteSubmit}>
              <label>
                <span>I need</span>
                <select
                  value={serviceNeed}
                  onChange={(event) => setServiceNeed(event.target.value)}
                >
                  {serviceOptions.map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>I've been living in my home for</span>
                <input
                  min="0"
                  inputMode="numeric"
                  value={years}
                  onChange={(event) => setYears(event.target.value)}
                  type="number"
                />
              </label>
              <label>
                <span>I've made this many HVAC upgrades</span>
                <input
                  min="0"
                  inputMode="numeric"
                  value={upgrades}
                  onChange={(event) => setUpgrades(event.target.value)}
                  type="number"
                />
              </label>
              <button
                className="button button-primary"
                onClick={() => setQuoteGenerated(true)}
                type="button"
              >
                Generate
                <Gauge aria-hidden="true" size={18} />
              </button>
            </form>

            <aside className="quote-result" aria-live="polite">
              <ThermometerSun aria-hidden="true" size={28} />
              <p className="eyebrow">Estimated range</p>
              {quoteGenerated ? (
                <>
                  <strong>
                    ${estimate.low.toLocaleString()} - $
                    {estimate.high.toLocaleString()}
                  </strong>
                  <p>
                    A technician can firm this up on-site and walk through the
                    clearest path to comfort.
                  </p>
                </>
              ) : (
                <>
                  <strong>Ready when you are.</strong>
                  <p>
                    Answer three quick fields and generate a starting range for
                    your project.
                  </p>
                </>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="area-check page-shell" aria-labelledby="area-title">
        <div>
          <p className="eyebrow">Service area</p>
          <h2 id="area-title">Do we service your area?</h2>
          <p>Type in your address and we'll let you know.</p>
        </div>
        <form className="area-form" onSubmit={handleAreaSubmit}>
          <label className="sr-only" htmlFor="address">
            Address
          </label>
          <MapPin aria-hidden="true" size={19} />
          <input
            id="address"
            name="address"
            ref={addressInputRef}
            value={address}
            onChange={(event) => {
              setAddress(event.target.value);
              setAreaChecked(false);
            }}
            placeholder="Street address"
          />
          <button onClick={checkServiceArea} type="button">
            Enter
          </button>
        </form>
        {areaChecked ? (
          <p className="area-success">
            <Check aria-hidden="true" size={18} />
            Yes. Schedule an appointment and we'll take it from here.
          </p>
        ) : null}
      </section>

      <section className="section page-shell" id="process">
        <div className="section-heading">
          <p className="eyebrow">Our better-experience process</p>
          <h2>Simple steps, clear expectations, faster comfort.</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-step" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="page-shell about-layout">
          <div>
            <p className="eyebrow">About Aer Homes</p>
            <h2>New company energy, decade-deep HVAC experience.</h2>
          </div>
          <div>
            <p>
              We may be a new company, but we are not new to the space. We have
              spent the last decade streamlining and improving our customer
              service processes to give you the best experience possible.
            </p>
            <p>
              That includes pricing. We source only the best products at the
              best prices to ensure maximum comfort in your home and your bank
              account.
            </p>
            <a className="text-link" href="#schedule">
              Want the full story?
              <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="schedule-section page-shell" id="schedule">
        <div>
          <p className="eyebrow">Schedule a visit</p>
          <h2>Comfort now, pay later.</h2>
          <p>
            Book online or call Aer Homes and we'll help you choose the next
            best step for your home.
          </p>
        </div>
        <div className="schedule-actions">
          <a className="button button-primary" href="tel:+18015550134">
            <PhoneCall aria-hidden="true" size={18} />
            Call
          </a>
          <a className="button button-secondary" href="mailto:hello@aerhomes.com">
            Online
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <img src="/aerhomes-logo.png" alt="Aer Homes" />
          <p>Friendly, reliable HVAC service for more comfortable homes.</p>
          <div className="footer-note">
            <ShieldCheck aria-hidden="true" size={18} />
            160 day guarantee
          </div>
        </div>
      </footer>
    </main>
  );
}
