import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, MapPin, Phone, Menu, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import detail from "@/assets/detail.jpg";
import { Chatbot } from "@/components/Chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GFM Maroc — Gestion et valorisation d'actifs immobiliers, Casablanca" },
      { name: "description", content: "General Firm of Morocco : gestion de valeur immobilière, conseil en gestion, management et stratégie à Casablanca." },
      { property: "og:title", content: "GFM Maroc — General Firm of Morocco" },
      { property: "og:description", content: "Gestion et valorisation de vos actifs immobiliers. Casablanca, Maroc." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["GFM Maroc", "#gfm"],
  ["Domaines", "#domaines"],
  ["Approche", "#approche"],
  ["Contact", "#contact"],
];

const CTA = ({ label = "Parler de votre projet", light = false }: { label?: string; light?: boolean }) => (
  <a
    href="#contact"
    className={`group inline-flex items-center gap-3 rounded-sm px-6 py-3.5 text-sm font-semibold tracking-wide transition-all ${
      light ? "bg-accent text-accent-foreground hover:bg-primary-foreground" : "bg-primary text-primary-foreground hover:bg-navy-deep"
    }`}
  >
    {label}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </a>
);

function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className={`flex h-10 w-10 items-center justify-center border font-display text-sm font-bold ${light ? "border-accent text-accent" : "border-primary text-primary"}`}>GFM</span>
      <span className={`hidden text-[0.65rem] uppercase leading-tight tracking-[0.25em] sm:block ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        General Firm<br />of Morocco
      </span>
    </a>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div id="top" className="bg-background text-foreground">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-primary-foreground/10 bg-navy-deep/85 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Logo light />
          <nav className="hidden items-center gap-10 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="text-sm text-primary-foreground/75 transition-colors hover:text-accent">{l}</a>
            ))}
          </nav>
          <div className="hidden md:block"><CTA light /></div>
          <button className="text-primary-foreground md:hidden" onClick={() => setMenu(!menu)} aria-label="Menu">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <div className="flex flex-col gap-4 border-t border-primary-foreground/10 px-6 py-6 md:hidden">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setMenu(false)} className="text-primary-foreground/85">{l}</a>
            ))}
            <CTA light />
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-deep">
        <img src={hero} alt="Architecture contemporaine à Casablanca" width={1600} height={1104} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
          <div className="max-w-3xl animate-rise">
            <p className="eyebrow mb-6">Casablanca · Maroc</p>
            <h1 className="text-4xl font-semibold leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl">
              Gestion et valorisation de vos actifs immobiliers
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
              GFM Maroc accompagne les enjeux immobiliers à la croisée de la gestion, du management et du conseil stratégique.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <CTA light />
              <a href="tel:+212520327193" className="text-sm text-primary-foreground/80 underline-offset-4 hover:underline">+212 520 327 193</a>
            </div>
          </div>
        </div>
      </section>

      {/* GFM */}
      <section id="gfm" className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:items-center">
        <img src={detail} alt="Détail architectural" loading="lazy" width={1008} height={1200} className="aspect-[4/5] w-full object-cover" />
        <div>
          <p className="eyebrow mb-5">GFM Maroc</p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">General Firm of Morocco</h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Basée à Casablanca, GFM Maroc évolue dans l'univers de la gestion de valeur immobilière. Son activité s'inscrit à l'intersection de l'immobilier, de la gestion et du conseil stratégique.
          </p>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {["Gestion de valeur immobilière", "Conseil en gestion", "Management et stratégie"].map((t) => (
              <li key={t} className="flex items-center justify-between py-4 font-medium">{t}<span className="h-px w-8 bg-accent" /></li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">Président Directeur Général : <span className="font-semibold text-foreground">Saad Sefrioui</span></p>
        </div>
      </section>

      {/* Domaines */}
      <section id="domaines" className="bg-primary py-28 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow mb-5">Domaines d'intervention</p>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">Trois expertises complémentaires</h2>
          <div className="mt-16 grid gap-px bg-primary-foreground/10 md:grid-cols-3">
            {[
              ["01", "Gestion de valeur immobilière", "Une attention portée à la valeur des actifs immobiliers et à leur gestion dans la durée."],
              ["02", "Conseil en gestion", "Un regard de conseil sur les problématiques de gestion liées aux enjeux immobiliers."],
              ["03", "Management & stratégie", "Une approche managériale et stratégique pour éclairer les décisions."],
            ].map(([n, t, d]) => (
              <div key={n} className="group bg-primary p-10 transition-colors hover:bg-navy-deep">
                <span className="font-display text-sm text-accent">{n}</span>
                <h3 className="mt-10 text-2xl font-semibold">{t}</h3>
                <p className="mt-4 leading-relaxed text-primary-foreground/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approche */}
      <section id="approche" className="mx-auto max-w-7xl px-6 py-28">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5">Une approche orientée valeur</p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">Comprendre · Piloter · Valoriser</h2>
          <p className="mt-6 text-muted-foreground">Trois temps pour appréhender un enjeu immobilier avec méthode et recul.</p>
        </div>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {[
            ["Comprendre", "Analyser le contexte, l'actif et les objectifs pour poser un diagnostic clair."],
            ["Piloter", "Structurer la gestion et les décisions avec une vision de management."],
            ["Valoriser", "Orienter chaque choix vers la préservation et le développement de la valeur."],
          ].map(([t, d], i) => (
            <div key={t} className="border-t-2 border-primary pt-8">
              <span className="text-sm text-accent">Étape {i + 1}</span>
              <h3 className="mt-3 text-2xl font-semibold">{t}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-14"><CTA /></div>
      </section>

      {/* Réassurance */}
      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          {[
            ["Implantation", "Casablanca, Maroc"],
            ["Spécialisation", "Univers immobilier"],
            ["Compétences", "Gestion, management, stratégie"],
          ].map(([k, v]) => (
            <div key={k} className="border-border px-6 py-12 md:border-r md:last:border-r-0">
              <p className="eyebrow">{k}</p>
              <p className="mt-3 font-display text-xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Big CTA */}
      <section className="bg-navy-deep py-28 text-center text-primary-foreground">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">Vous avez un projet ou un enjeu immobilier ?</h2>
          <p className="mt-6 text-primary-foreground/70">Échangeons sur votre situation.</p>
          <div className="mt-10"><CTA label="Nous contacter" light /></div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Parler de votre projet</h2>
          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <p>59 bd Emile Zola, 3e étage<br />20310 Casablanca, Maroc</p>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div className="flex flex-col">
                <a href="tel:+212520327193" className="hover:text-accent">+212 520 327 193</a>
                <a href="tel:+212520439470" className="hover:text-accent">+212 520 439 470</a>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-3">
          {sent ? (
            <div className="border border-border bg-card p-10">
              <h3 className="text-2xl font-semibold">Merci pour votre message.</h3>
              <p className="mt-3 text-muted-foreground">Nous reviendrons vers vous dans les meilleurs délais.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              {[
                ["Nom", "text", true],
                ["Entreprise", "text", false],
                ["Téléphone", "tel", true],
                ["Email", "email", true],
              ].map(([l, t, r]) => (
                <label key={l as string} className="text-sm">
                  <span className="mb-2 block text-muted-foreground">{l}{r ? " *" : ""}</span>
                  <input type={t as string} required={r as boolean} maxLength={120} className="w-full border-b border-input bg-transparent py-2.5 outline-none transition-colors focus:border-accent" />
                </label>
              ))}
              <label className="text-sm sm:col-span-2">
                <span className="mb-2 block text-muted-foreground">Objet de la demande *</span>
                <input required maxLength={150} className="w-full border-b border-input bg-transparent py-2.5 outline-none focus:border-accent" />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="mb-2 block text-muted-foreground">Message *</span>
                <textarea required rows={4} maxLength={2000} className="w-full resize-none border-b border-input bg-transparent py-2.5 outline-none focus:border-accent" />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex items-center gap-3 rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-navy-deep">
                  Envoyer la demande <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-deep text-primary-foreground/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-6 text-sm">Gestion et valorisation de vos actifs immobiliers.</p>
          </div>
          <div className="text-sm">
            <p className="eyebrow mb-4">Coordonnées</p>
            <p>59 bd Emile Zola, 3e étage, 20310 Casablanca</p>
            <p className="mt-2"><a href="tel:+212520327193" className="hover:text-accent">+212 520 327 193</a> · <a href="tel:+212520439470" className="hover:text-accent">+212 520 439 470</a></p>
          </div>
          <div className="text-sm">
            <p className="eyebrow mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-accent">{l}</a>)}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 py-6 text-center text-xs">© GFM Maroc — General Firm of Morocco</div>
      </footer>

      <Chatbot />
    </div>
  );
}
