import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BookOpen, BriefcaseBusiness, House, UsersRound } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ContactForm } from "@/components/ContactForm";
import { Navigation } from "@/components/Navigation";
import { Reveal } from "@/components/Reveal";

const pillars = [
  { n: "01", title: "Gemeinschaft", icon: UsersRound, text: "Gemeinsame Unternehmungen, Veranstaltungen und Freundschaften, die über das Studium hinausreichen." },
  { n: "02", title: "Studium", icon: BookOpen, text: "Unterstützung beim zielstrebigen Studium, bei Praktika, Finanzierung, Bewerbung und Berufseinstieg." },
  { n: "03", title: "Entwicklung", icon: BriefcaseBusiness, text: "Rhetorik, Diskussionsführung, Veranstaltungsorganisation, Selbstorganisation und Verantwortung in der Gruppe." },
  { n: "04", title: "Netzwerk", icon: House, text: "Lebenslanger Zugang zu einem weltweiten BDIC-Netzwerk von über 3.000 Akademikern." },
];

const milestones = [
  ["1921", "Gründung der TwV Teutonia im Gasthaus „Zur Sonne“ in Saarbrücken-Malstatt durch Eich, Hayo und Botzner."],
  ["1928", "Gründung des Alt-Herren-Verbandes."],
  ["1936", "Verbot des Verbindungslebens, Auflösung der Verbindung und öffentliche Verbrennung des Verbindungseigentums."],
  ["1956", "Wiedergründung des Alt-Herren-Verbandes und einer neuen Aktivitas im Hotel „Bastei“."],
  ["1957", "Eintritt in den BDIC – Korporationsverband an Deutschen Hochschulen."],
  ["1984", "Erwerb und Einweihung des Teutonenhauses in der Blücherstraße 20."],
  ["1996", "75. Stiftungsfest im Festsaal des Saarbrücker Schlosses."],
  ["2021", "100 Jahre TwV Teutonia – ein Jahrhundert Bundesbrüderlichkeit."],
];

const features = ["Sechs möblierte Studentenzimmer", "Zimmergrößen von 10–26 m²", "WLAN im gesamten Haus", "Gemeinschaftsküche", "Computer- und Arbeitsmöglichkeiten", "Kneipraum und Veranstaltungsräume", "Gute ÖPNV-Anbindung", "Nähe zu Altstadt, Universität und htw saar"];

function Divider({ dark = false }: { dark?: boolean }) {
  return <div className={`thread-divider ${dark ? "thread-divider--dark" : ""}`} aria-hidden="true"><span /><i /><span /></div>;
}

export default function Home() {
  return (
    <main>
      <Navigation />
      <CinematicHero />

      <section id="teutonia" className="editorial intro-section">
        <div className="enter-house"><span>Die Tür steht offen</span><ArrowDownRight /></div>
        <div className="section-grid">
          <Reveal className="section-label"><span>01</span><p>Wer wir sind</p></Reveal>
          <Reveal className="section-heading"><p className="kicker">Tradition in Bewegung</p><h2>Seit über 100 Jahren.<br /><em>Und immer jung geblieben.</em></h2></Reveal>
          <Reveal className="intro-copy">
            <p className="lead">Die Technisch-wissenschaftliche Studentenverbindung Teutonia zu Saarbrücken im BDIC ist eine konfessionell ungebundene, nicht schlagende Gemeinschaft von Studenten und Absolventen aller Fachrichtungen der Hochschulen des Saarlandes.</p>
            <p>In allen Lebenslagen, über Generationen hinweg füreinander einzustehen und zueinander zu halten – das ist unsere Bundesbrüderlichkeit.</p>
          </Reveal>
        </div>
        <div className="facts" aria-label="Fakten zur Teutonia">
          <Reveal><strong>1921</strong><span>in Saarbrücken gegründet</span></Reveal>
          <Reveal delay={.1}><strong>100+</strong><span>Jahre Tradition</span></Reveal>
          <Reveal delay={.2}><strong>Offen</strong><span>für unterschiedliche Fachrichtungen</span></Reveal>
        </div>
        <Divider />
      </section>

      <section id="gemeinschaft" className="editorial pillars-section">
        <div className="section-grid">
          <Reveal className="section-label"><span>02</span><p>Gemeinsam Spaß &amp; Erfolg</p></Reveal>
          <Reveal className="section-heading"><p className="kicker">Was uns trägt</p><h2>Vier Seiten.<br /><em>Ein gemeinsames Fundament.</em></h2></Reveal>
        </div>
        <div className="pillars">
          {pillars.map((p, i) => <Reveal key={p.n} className="pillar" delay={i * .06}><div className="pillar__top"><span>{p.n}</span><p.icon aria-hidden="true" /></div><h3>{p.title}</h3><p>{p.text}</p><div className="pillar__thread" /></Reveal>)}
        </div>
      </section>

      <section id="haus" className="house-section">
        <div className="house-image-primary">
          <Image src="/media/haus-3.jpg" alt="Das Teutonenhaus mit der schwarz-gold-grünen Flagge" fill sizes="(max-width: 900px) 100vw, 48vw" />
          <span>Blücherstraße 20</span>
        </div>
        <div className="house-content">
          <Reveal className="section-label section-label--dark"><span>03</span><p>Das Teutonenhaus</p></Reveal>
          <Reveal><p className="kicker kicker--gold">St. Arnual · Saarbrücken</p><h2>Unser Zuhause<br /><em>in St. Arnual.</em></h2></Reveal>
          <Reveal className="house-copy"><p>Das Teutonenhaus steht in Saarbrücken-St. Arnual, nahe der Christkönig-Kirche und rund 50 Meter vom Saarufer entfernt.</p><p>Die Jugendstilvilla wurde 1904 errichtet. Seit ihrer Einweihung im Oktober 1984 ist sie Mittelpunkt des Verbindungslebens der Teutonia.</p><p>Sechs möblierte Studentenzimmer bieten Raum zum Wohnen, Lernen und Leben.</p></Reveal>
          <ul className="features">{features.map((feature, i) => <li key={feature}><span>{String(i + 1).padStart(2, "0")}</span>{feature}</li>)}</ul>
          <a href="#kontakt" className="button button--outline">Haus besuchen <ArrowUpRight /></a>
        </div>
        <div className="house-gallery">
          <figure><Image src="/media/haus-1.jpg" alt="Frontansicht der Jugendstilvilla im Sommer" fill sizes="40vw" /><figcaption>Fassade · St. Arnual</figcaption></figure>
          <figure><Image src="/media/image1423.jpeg" alt="Das Teutonenhaus im winterlichen Straßenraum" fill sizes="60vw" /><figcaption>Ein Haus mit Geschichte · Seit 1984 unser Zuhause</figcaption></figure>
        </div>
      </section>

      <section id="geschichte" className="history-section">
        <div className="history-head">
          <Reveal className="section-label section-label--dark"><span>04</span><p>Geschichte</p></Reveal>
          <Reveal><p className="kicker kicker--gold">Ein Jahrhundert im Wandel</p><h2>Geschichte kennen.<br /><em>Gegenwart gestalten.</em></h2></Reveal>
          <Reveal><p>Teutonia wurde 1921 gegründet, 1936 verboten und nach dem Zweiten Weltkrieg neu aufgebaut. Wir erzählen diese Geschichte bewusst, sachlich und ohne schwierige Zeiten zu verklären.</p></Reveal>
        </div>
        <div className="timeline" role="list">
          {milestones.map(([year, text], index) => <Reveal className="timeline__item" key={year}><div className="timeline__marker"><span>{String(index + 1).padStart(2, "0")}</span><i /></div><time>{year}</time><p>{text}</p></Reveal>)}
        </div>
      </section>

      <section className="life-section" aria-labelledby="leben-heading">
        <div className="life-heading">
          <Reveal className="section-label"><span>05</span><p>Leben im Haus</p></Reveal>
          <Reveal><p className="kicker">Nicht nur ein Ort</p><h2 id="leben-heading">Wo aus Begegnungen<br /><em>Verbindungen werden.</em></h2></Reveal>
        </div>
        <div className="journal">
          <Reveal className="journal__image journal__image--tall"><Image src="/media/haus-1.jpg" alt="Sonnige Ansicht des Teutonenhauses" fill sizes="50vw" /><span>01 / Ankommen</span></Reveal>
          <Reveal className="journal__copy"><p className="dropcap">Gemeinsames Lernen, Vorträge aus Wissenschaft und Industrie und Gespräche zwischen Studenten und Alumni gehören ebenso zum Haus wie gesellige Abende und Grillabende im Hof.</p><p>Hier entstehen Freundschaften über Generationen – im Alltag, bei Veranstaltungen und durch gegenseitige Unterstützung im Studium.</p></Reveal>
          <Reveal className="journal__quote"><blockquote>„Gemeinsam lernen.<br />Wohnen. Leben.“</blockquote><span>Teutonia Saarbrücken</span></Reveal>
          <Reveal className="journal__image journal__image--wide"><Image src="/media/haus-3.jpg" alt="Flagge der Teutonia vor dem Verbindungshaus" fill sizes="60vw" /><span>02 / Farbe zeigen</span></Reveal>
        </div>
      </section>

      <section id="mitglied" className="join-section">
        <div className="join-bg" aria-hidden="true"><Image src="/media/edit5up.png" alt="" fill sizes="100vw" /></div>
        <div className="join-inner">
          <Reveal className="section-label section-label--dark"><span>06</span><p>Teutone werden</p></Reveal>
          <Reveal className="join-title"><p className="kicker kicker--gold">Komm ins Gespräch</p><h2>Gemeinsam Spaß<br /><em>und Erfolg.</em></h2><p>Bei uns erwartet dich eine Mischung aus unterschiedlichen Charakteren, Studiengängen, Berufsfeldern und Interessen.</p><p>Wenn du Lust auf Gemeinschaft, persönliche Entwicklung und ein Netzwerk hast, das über das Studium hinausreicht, möchten wir dich kennenlernen.</p></Reveal>
          <div className="join-columns">
            <Reveal><h3>Was wir bieten</h3><ul>{["Rat und Unterstützung in unterschiedlichen Lebenslagen", "Eigene Zimmer für Studenten", "Zugang zum BDIC-Netzwerk", "Persönliche und soziale Weiterentwicklung", "Hilfe bei Praktika und Berufseinstieg", "Erfahrung in Organisation, Führung und Rhetorik"].map(x => <li key={x}>{x}</li>)}</ul></Reveal>
            <Reveal><h3>Was wir erwarten</h3><ul>{["Aktives Engagement", "Mithilfe bei Veranstaltungen", "Teilnahme am Verbindungsleben", "Ein zielstrebiges Studium", "Verantwortung für die Gemeinschaft"].map(x => <li key={x}>{x}</li>)}</ul></Reveal>
          </div>
          <Reveal className="join-actions"><a href="#kontakt" className="button button--gold">Kontakt aufnehmen <ArrowUpRight /></a><a href="#haus" className="text-link">Das Teutonenhaus besuchen <ArrowDownRight /></a></Reveal>
        </div>
      </section>

      <section id="kontakt" className="contact-section">
        <div className="contact-top">
          <Reveal className="section-label"><span>07</span><p>Kontakt</p></Reveal>
          <Reveal><p className="kicker">Einfach kennenlernen</p><h2>Die Tür steht offen.</h2></Reveal>
          <Reveal className="contact-address"><p>TwV Teutonia zu Saarbrücken im BDIC<br />Blücherstraße 20<br />66119 Saarbrücken<br />Deutschland</p><a href="mailto:info@teutonia.saarland">info@teutonia.saarland <ArrowUpRight /></a></Reveal>
        </div>
        <ContactForm />
        <a className="map" href="https://www.openstreetmap.org/search?query=Bl%C3%BCcherstra%C3%9Fe%2020%2C%2066119%20Saarbr%C3%BCcken" target="_blank" rel="noreferrer" aria-label="Adresse in OpenStreetMap öffnen">
          <div className="map__grid" /><div className="map__river">SAAR</div><div className="map__pin"><i /><strong>Teutonenhaus</strong><span>Blücherstraße 20</span></div><span className="map__link">In OpenStreetMap öffnen <ArrowUpRight /></span>
        </a>
      </section>

      <footer className="footer">
        <div className="footer__top"><div className="footer__brand"><Image src="/media/image1219.jpeg" alt="Wappen der TwV Teutonia" width={90} height={100} /><p>TwV Teutonia zu Saarbrücken im BDIC<br /><span>Seit 1921</span></p></div><nav aria-label="Fußnavigation"><a href="#teutonia">Teutonia</a><a href="#haus">Haus</a><a href="#geschichte">Geschichte</a><a href="#mitglied">Teutone werden</a><a href="#kontakt">Kontakt</a></nav><address>Blücherstraße 20<br />66119 Saarbrücken<br /><a href="mailto:info@teutonia.saarland">info@teutonia.saarland</a></address></div>
        <div className="flag" aria-label="Flagge der Teutonia: Schwarz, Gold und Grün"><i /><i /><i /></div>
        <div className="footer__bottom"><p>Die Verbindung ist keine Frage der Zeit. <em>Sie ist eine Frage der Einstellung.</em></p><div><a href="https://www.teutonia.saarland/impressum">Impressum</a><a href="https://www.teutonia.saarland/datenschutz">Datenschutz</a></div></div>
      </footer>
    </main>
  );
}
