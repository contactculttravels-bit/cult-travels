import { SiteHeader } from "./SiteHeader";

const serviceCards = [
  {
    code: "WE",
    title: "Wine Experiences",
    description:
      "Curated tastings, cellar visits, and winemaker encounters in Bordeaux's finest estates.",
    featured: true,
  },
  {
    code: "TP",
    title: "Tourism Packages",
    description:
      "Complete travel packages combining wine, culture, gastronomy, and leisure activities.",
  },
  {
    code: "FT",
    title: "Flight Tickets",
    description:
      "Competitive rates on international and domestic flights with flexible booking options.",
  },
  {
    code: "TI",
    title: "Travel Insurance",
    description:
      "Comprehensive coverage designed for wine travelers, from trip cancellation to wine protection.",
  },
  {
    code: "EP",
    title: "Exchange Programs",
    description:
      "Cultural immersion and educational exchange programs in wine-producing regions.",
  },
];

const programs = [
  {
    region: "Bordeaux",
    tag: "Connoisseur",
    title: "The Soul of Bordeaux: Beyond the Labels",
    description:
      "Discover the families, stories, and terroirs behind Bordeaux's greatest wines.",
    curator: "Isabelle Moreau",
    meta: "5 days / 4 nights",
    guests: "2-6 guests",
    price: "EUR 4800",
    image: "/photos%20cult%20travels/soul-bordeaux.jpg",
    imagePosition: "center center",
  },
  {
    region: "Bordeaux",
    tag: "Luxury",
    title: "Bordeaux for Collectors: Investment & Passion",
    description:
      "Build your cellar with confidence through exclusive access and expert guidance.",
    curator: "Isabelle Moreau",
    meta: "4 days / 3 nights",
    guests: "2-4 guests",
    price: "EUR 6500",
    image: "/photos%20cult%20travels/bordeaux.jpg",
    imagePosition: "center center",
  },
  {
    region: "Tuscany",
    tag: "Cultural",
    title: "Tuscany Unveiled: Wine, Art & La Dolce Vita",
    description:
      "Experience the Italian art of living through wine, food, and timeless beauty.",
    curator: "Marco Bellini",
    meta: "6 days / 5 nights",
    guests: "2-6 guests",
    price: "EUR 5200",
    image: "/photos%20cult%20travels/tuscany.jpg",
    imagePosition: "center center",
  },
];

const curators = [
  {
    name: "Isabelle Moreau",
    location: "Bordeaux, France",
    bio:
      "Native Bordelaise sommelier with 15 years of experience and deep connections to the region's finest estates.",
    chips: ["Bordeaux Wines", "First Growth Estates"],
    programs: "2 programs",
    image: "/photos%20cult%20travels/bordeaux.jpg",
    imagePosition: "center center",
  },
  {
    name: "Marco Bellini",
    location: "Greve in Chianti, Italy",
    bio:
      "Fifth-generation Tuscan winemaker sharing authentic Italian wine culture and hidden countryside gems.",
    chips: ["Tuscan Wines", "Brunello di Montalcino"],
    programs: "1 program",
    image: "/photos%20cult%20travels/tuscany.jpg",
    imagePosition: "center center",
  },
  {
    name: "Claire Dubois",
    location: "Beaune, France",
    bio:
      "Geologist-turned-wine expert revealing the science and soul of Burgundy's famed terroirs.",
    chips: ["Burgundy Wines", "Terroir Science"],
    programs: "1 program",
    image: "/photos%20cult%20travels/burgundy.jpg",
    imagePosition: "center center",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Vision",
    text:
      "Tell us about your dream trip -- destinations, interests, dates, and group size. No detail is too small.",
  },
  {
    number: "02",
    title: "Meet Your Curator",
    text:
      "We match you with a specialist who knows your chosen region inside out and designs a bespoke itinerary.",
  },
  {
    number: "03",
    title: "Refine Your Itinerary",
    text:
      "Review your personalized proposal, request adjustments, and approve every detail before you depart.",
  },
  {
    number: "04",
    title: "Travel with Confidence",
    text:
      "Enjoy your journey with 24/7 concierge support, exclusive access, and every reservation handled for you.",
  },
];

const footerColumns = [
  {
    title: "Wine Experiences",
    links: [
      "Wine Immersion",
      "Gastronomy",
      "Estate Stays",
      "Collectors Access",
      "Cultural Heritage",
      "Private Access",
    ],
  },
  {
    title: "Explore",
    links: ["Destinations", "Wine Journeys", "Curators", "Recommended Stays", "Curated Dining", "Trips"],
  },
  {
    title: "Quick Links",
    links: ["About Us", "Blog", "FAQ", "Contact"],
  },
  {
    title: "Services",
    links: ["Wine Tourism", "Tourism Packages", "Flight Tickets", "Travel Insurance", "Exchange Programs"],
  },
];

export default function Home() {
  return (
    <main className="cult-page">
      <SiteHeader />

      <section className="hero" id="hero">
        <div className="hero-overlay" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="section-kicker light">
              <span className="kicker-line" />
              Bordeaux &amp; Beyond
            </div>
            <h1>Where Travel Comes Together</h1>
            <p>
              Curated experiences and complete travel services in one place -- organized, seamless, and thoughtfully
              planned.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#services">
                Explore Experiences <span aria-hidden="true">-&gt;</span>
              </a>
              <a className="button button-ghost" href="#cta">
                Request a Quote
              </a>
            </div>
          </div>

          <div className="hero-offers">
            <div className="offers-label">
              <span>What we offer</span>
            </div>
            <div className="offer-pills">
              <span>Wine Experiences</span>
              <span>Tourism Packages</span>
              <span>Flight Tickets</span>
              <span>Travel Insurance</span>
              <span>Exchange Programs</span>
            </div>
            <div className="scroll-mark">Scroll</div>
          </div>
        </div>
      </section>

      <section className="partners">
        <div className="shell">
          <p className="partner-title">Trusted by leading publications and partners</p>
          <div className="partner-logos">
            <span>WS Wine Spectator</span>
            <span>DC Decanter</span>
            <span>CNT Conde Nast Traveler</span>
            <span>WE Wine Enthusiast</span>
            <span>BWC Bordeaux Wine Council</span>
            <span>T+L Travel + Leisure</span>
          </div>
        </div>
      </section>

      <section className="section section-services" id="services">
        <div className="shell">
          <div className="section-head centered">
            <p className="section-tag">Our Services</p>
            <h2>Everything You Need for Your Trip</h2>
            <p className="section-subtitle">
              From wine experiences in Bordeaux to flights, insurance, and exchange programs -- we handle it all.
            </p>
          </div>

          <div className="service-grid">
            {serviceCards.map((card) => (
              <article className={`service-card${card.featured ? " is-featured" : ""}`} key={card.title}>
                <div className="service-icon">{card.code}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="destinations">
        <div className="shell">
          <div className="section-head split">
            <div>
              <p className="section-tag neutral">Destinations</p>
              <h2>Our Destinations</h2>
              <p className="section-subtitle left">
                Bordeaux is our flagship wine destination, with more regions opening soon.
              </p>
            </div>
            <a className="text-link" href="#footer">
              All Destinations <span aria-hidden="true">↗</span>
            </a>
          </div>

          <article className="destination-hero-card">
            <div
              className="destination-hero-image"
              style={{ backgroundImage: "url('/photos%20cult%20travels/bordeaux.jpg')" }}
            />
            <div className="destination-hero-copy">
              <span className="availability-pill">Now Available</span>
              <p>France</p>
              <h3>Bordeaux</h3>
              <p className="destination-text">
                The wine capital of the world, home to legendary estates and centuries of tradition.
              </p>
            </div>
          </article>

          <div className="destination-grid">
            <article className="destination-mini-card muted-left">
              <div className="mini-badge">Coming Soon</div>
              <p>France</p>
              <h3>Burgundy</h3>
            </article>
            <article className="destination-mini-card muted-right">
              <div className="mini-badge">Coming Soon</div>
              <p>Italy</p>
              <h3>Tuscany</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="programs">
        <div className="shell">
          <div className="section-head split">
            <div>
              <p className="section-tag">Featured</p>
              <h2>Expert-Curated Programs</h2>
              <p className="section-subtitle left">
                Unique wine experiences designed by specialists who bring personal knowledge, insider access, and
                authentic connections.
              </p>
            </div>
            <a className="button button-outline small" href="#cta">
              All Programs <span aria-hidden="true">-&gt;</span>
            </a>
          </div>

          <div className="program-grid">
            {programs.map((program) => (
              <article className="program-card" key={program.title}>
                <div
                  className="program-image"
                  style={{
                    backgroundImage: `url('${program.image}')`,
                    backgroundPosition: program.imagePosition,
                  }}
                >
                  <span>{program.region}</span>
                  <span>{program.tag}</span>
                </div>
                <div className="program-body">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <p className="program-curator">Curated by {program.curator}</p>
                  <div className="program-meta">
                    <span>{program.meta}</span>
                    <span>{program.guests}</span>
                  </div>
                </div>
                <div className="program-footer">
                  <div>
                    <small>From</small>
                    <strong>{program.price}</strong>
                  </div>
                  <a className="card-cta" href="#cta">
                    View Details
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section curators-section" id="curators">
        <div className="shell">
          <div className="section-head">
            <p className="section-tag">Meet Our</p>
            <h2>Meet Our Expert Curators</h2>
            <p className="section-subtitle left">
              Travel specialists, sommeliers, and regional experts who design unforgettable wine experiences with
              their personal touch.
            </p>
          </div>

          <div className="curator-grid">
            {curators.map((curator) => (
              <article className="curator-card" key={curator.name}>
                <div
                  className="curator-cover"
                  style={{
                    backgroundImage: `url('${curator.image}')`,
                    backgroundPosition: curator.imagePosition,
                  }}
                />
                <div className="curator-headline">
                  <div className="avatar-badge">{curator.name.slice(0, 2).toUpperCase()}</div>
                  <div>
                    <h3>{curator.name}</h3>
                    <p>{curator.location}</p>
                  </div>
                </div>
                <div className="curator-body">
                  <p>{curator.bio}</p>
                  <div className="chip-row">
                    {curator.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
                <div className="curator-footer">
                  <span>{curator.programs}</span>
                  <a href="#cta">
                    View Profile <span aria-hidden="true">-&gt;</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="center-action">
            <a className="button button-outline" href="#cta">
              All Curators <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="shell narrow">
          <div className="section-head centered">
            <p className="section-tag">Your Journey</p>
            <h2>How It Works</h2>
            <p className="section-subtitle">
              From your first inquiry to your last glass of wine, we handle every detail.
            </p>
          </div>

          <div className="process-grid">
            {steps.map((step) => (
              <article className="process-card" key={step.number}>
                <div className="process-icon">
                  <span>{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>

          <div className="center-action">
            <a className="button button-solid" href="#cta">
              Start Planning Your Trip <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section testimonials-wrap">
        <div className="shell narrow">
          <div className="section-head centered">
            <p className="section-tag">Testimonials</p>
            <h2>What Our Travelers Say</h2>
            <p className="section-subtitle">Stories from guests who&apos;ve experienced the Cult Travels difference.</p>
          </div>

          <article className="testimonial-card-large">
            <div className="stars">★★★★★</div>
            <blockquote>
              “An extraordinary week that changed how we think about wine forever. Our curator arranged a private
              cellar visit at a domaine that has been in the same family for 400 years. The tasting with the winemaker
              over dinner was the highlight of our year.”
            </blockquote>
            <div className="testimonial-meta">
              <div>
                <strong>Charlotte &amp; Pierre Dupont</strong>
                <span>Paris, France</span>
              </div>
              <div className="experience-tag">
                <small>Experience</small>
                <strong>Burgundy Grand Cru Experience</strong>
              </div>
            </div>
            <div className="slider-dots" aria-hidden="true">
              <span />
              <span className="active" />
              <span />
              <span />
            </div>
          </article>
        </div>
      </section>

      <section className="cta-band" id="cta">
        <div className="shell narrow cta-band-inner">
          <p className="section-tag light">Cult Travels</p>
          <h2>Ready to Plan Your Trip?</h2>
          <p>
            From Bordeaux wine experiences to flights and insurance -- tell us what you need and we&apos;ll take care of
            the rest.
          </p>
          <div className="hero-actions centered-actions">
            <a className="button button-light" href="mailto:hello@culttravels.com?subject=Request%20a%20Quote">
              Request a Quote <span aria-hidden="true">-&gt;</span>
            </a>
            <a className="button button-ghost-light" href="#services">
              Explore Experiences
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="footer">
        <div className="shell footer-grid">
          <section className="footer-brand">
            <a className="footer-logo" href="#hero">
              Cult Travels
            </a>
            <p>Your travel agency for Bordeaux wine experiences and complete travel services.</p>
            <ul className="contact-list">
              <li>hello@culttravels.com</li>
              <li>+33 5 56 12 34 56</li>
              <li>Bordeaux, France</li>
            </ul>
          </section>

          {footerColumns.map((column) => (
            <section key={column.title}>
              <h3>{column.title}</h3>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#hero">{link}</a>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="newsletter-panel">
            <h3>Join Our Newsletter</h3>
            <p>Receive exclusive offers and wine travel inspiration.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="button">Subscribe</button>
            </form>
            <div className="language-panel">
              <span>Select Language</span>
              <strong>English</strong>
            </div>
          </section>
        </div>

        <div className="shell footer-bottom">
          <span>© 2026 Cult Travels. All rights reserved.</span>
          <div>
            <a href="#hero">Privacy Policy</a>
            <a href="#hero">Terms of Service</a>
            <a href="#hero">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
