import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const replies: Record<string, string> = {
  "Présenter mon projet":
    "Avec plaisir. Le plus simple est de décrire votre projet ou votre enjeu immobilier via le formulaire de contact : notre équipe reviendra vers vous.",
  "Découvrir GFM Maroc":
    "GFM Maroc — General Firm of Morocco — est une société basée à Casablanca, référencée en gestion de valeur immobilière et en conseil en gestion, management et stratégie.",
  "Être recontacté":
    "Laissez vos coordonnées dans le formulaire de contact en bas de page, ou appelez-nous directement au +212 520 327 193.",
  Coordonnées:
    "59 bd Emile Zola, 3e étage, 20310 Casablanca. Tél. : +212 520 327 193 / +212 520 439 470.",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Comment pouvons-nous vous aider ?" },
  ]);

  const ask = (q: string) => {
    setMsgs((m) => [...m, { from: "user", text: q }, { from: "bot", text: replies[q] ?? "" }]);
    if (q === "Présenter mon projet" || q === "Être recontacté") {
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 600);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[min(22rem,calc(100vw-2.5rem))] animate-rise overflow-hidden rounded-md border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="text-sm font-semibold">GFM Maroc</p>
              <p className="text-xs opacity-70">Assistant</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X className="h-4 w-4" /></button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "bot" ? "mr-8 rounded-md bg-muted p-3 text-sm" : "ml-8 rounded-md bg-primary p-3 text-sm text-primary-foreground"}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border p-3">
            {Object.keys(replies).map((q) => (
              <button key={q} onClick={() => ask(q)} className="rounded-full border border-border px-3 py-1 text-xs transition-colors hover:border-accent hover:text-accent">
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ouvrir l'assistant"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl ring-1 ring-accent/40 transition-transform hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
