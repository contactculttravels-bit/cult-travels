const featuredJourneys = [
  {
    title: "Rivages secrets des Cyclades",
    length: "8 jours",
    blurb:
      "Une odyssee entre criques blanches, maisons sculptees par le vent et tables d'hotes au coucher du soleil.",
  },
  {
    title: "Safari doux en Tanzanie",
    length: "10 jours",
    blurb:
      "Des lodges intimistes, des guides francophones et un rythme pense pour observer sans jamais courir.",
  },
  {
    title: "Kyoto, Nara & onsens d'altitude",
    length: "12 jours",
    blurb:
      "Un Japon sensible, entre ryokans d'exception, ateliers d'artisans et montagnes enveloppees de brume.",
  },
];

const planningHighlights = [
  "Carnets de voyage sur-mesure",
  "Conciergerie avant, pendant et apres le depart",
  "Partenaires selectionnes sur place",
  "Options familles, lunes de miel et retreats",
];

const signatureReasons = [
  {
    label: "Curation precise",
    text: "Nous assemblons peu d'itineraires, mais chacun est compose comme une collection privee.",
  },
  {
    label: "Accompagnement humain",
    text: "Un expert vous suit du premier appel jusqu'au retour, avec une vraie connaissance du terrain.",
  },
  {
    label: "Esthetique du voyage",
    text: "Adresses, rythmes, experiences et pauses sont choisis pour laisser de la place a l'emerveillement.",
  },
];

const testimonials = [
  {
    quote:
      "Nous voulions un voyage de noces qui ne ressemble a aucun catalogue. Tout etait fluide, beau et incroyablement personnel.",
    name: "Camille & Idriss",
  },
  {
    quote:
      "Rarement vu un niveau de detail aussi eleve sans jamais perdre la spontaneite du voyage.",
    name: "Maison Varenne, retreat d'equipe",
  },
];

export default function Home() {
  return (
    <main className="atlas-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Atelier Atlas Voyages</p>
          <h1>Des voyages cousus main pour celles et ceux qui veulent ressentir un lieu avant de le cocher.</h1>
          <p className="hero-text">
            Nous concevons des itineraires elegants, sensoriels et parfaitement orchestres pour couples, familles,
            fondateurs et petites equipes en quete d'un depart memorable.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#contact">
              Planifier un appel
            </a>
            <a className="secondary-link" href="#circuits">
              Voir les itineraires
            </a>
          </div>
          <ul className="signal-list" aria-label="Services inclus">
            {planningHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-card" aria-label="Apercu d'un voyage signature">
          <div className="hero-card-top">
            <span>Depart signature</span>
            <strong>Mai a octobre</strong>
          </div>
          <div className="hero-card-body">
            <p className="hero-card-kicker">Destination du moment</p>
            <h2>Archipel grec en voilier prive</h2>
            <p>
              Six iles, un equipage discret, baignades a l'aube et diners sur des quais presque vides.
            </p>
          </div>
          <div className="hero-card-bottom">
            <div>
              <span>Duree ideale</span>
              <strong>7 a 9 nuits</strong>
            </div>
            <div>
              <span>Style</span>
              <strong>Luxe decontracte</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Indicateurs agence">
        <article>
          <strong>48h</strong>
          <span>pour recevoir une premiere direction</span>
        </article>
        <article>
          <strong>12</strong>
          <span>destinations signatures travaillees en profondeur</span>
        </article>
        <article>
          <strong>1:1</strong>
          <span>accompagnement par un conseiller dedie</span>
        </article>
      </section>

      <section className="journeys-section" id="circuits">
        <div className="section-heading">
          <p className="eyebrow">Circuits signatures</p>
          <h2>Trois points de depart, toujours adaptes a votre rythme, votre budget et votre facon de voyager.</h2>
        </div>

        <div className="journey-grid">
          {featuredJourneys.map((journey) => (
            <article className="journey-card" key={journey.title}>
              <p className="journey-length">{journey.length}</p>
              <h3>{journey.title}</h3>
              <p>{journey.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-panel">
          <p className="eyebrow">Notre methode</p>
          <h2>Nous partons d'une emotion, puis nous dessinons le bon tempo autour d'elle.</h2>
          <p>
            Une grande ville a vivre a l'aube. Une plage qui reste silencieuse apres 17h. Un lodge ou l'on a envie de
            rester plus longtemps. C'est ce niveau de sensation qui guide nos choix.
          </p>
        </div>

        <div className="reason-list">
          {signatureReasons.map((reason) => (
            <article key={reason.label}>
              <p>{reason.label}</p>
              <span>{reason.text}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonials-section" aria-label="Avis clients">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.name} className="testimonial-card">
            <p>{testimonial.quote}</p>
            <footer>{testimonial.name}</footer>
          </blockquote>
        ))}
      </section>

      <section className="contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">Premier rendez-vous</p>
          <h2>Parlez-nous de votre prochain depart, nous revenons avec une proposition claire et inspiree.</h2>
        </div>

        <div className="contact-layout">
          <form className="contact-card">
            <label>
              Votre prenom
              <input type="text" placeholder="Lea" />
            </label>
            <label>
              Destination ou envie
              <input type="text" placeholder="Japon, safari, bord de mer..." />
            </label>
            <label>
              Fenetre de depart
              <input type="text" placeholder="Octobre 2026" />
            </label>
            <label>
              Quelques mots sur le voyage reve
              <textarea placeholder="Ambiance, budget, personnes, rythme..." rows={5} />
            </label>
            <a className="primary-link full-width" href="mailto:bonjour@atelier-atlas.fr?subject=Projet%20de%20voyage">
              Envoyer la demande
            </a>
          </form>

          <aside className="contact-aside">
            <div>
              <p className="aside-label">Appel decouverte</p>
              <strong>20 minutes pour cadrer le voyage ideal</strong>
            </div>
            <div>
              <p className="aside-label">Inclus ensuite</p>
              <ul>
                <li>Direction creative de l'itineraire</li>
                <li>Selection d'adresses et d'experiences</li>
                <li>Budget estimatif et prochaines etapes</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
