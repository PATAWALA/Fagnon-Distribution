"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";

const KEY = "fagnon-popup-seen";

function seen() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* stockage indisponible */
  }
}

export function EmailPopup() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (seen()) return;
    const timer = window.setTimeout(() => {
      setOpen(true);
      markSeen();
    }, 20000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Saisissez une adresse email valide.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative mb-20 w-full max-w-md rounded-[2rem] bg-card p-7 shadow-2xl sm:mb-0"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {sent ? (
              <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-6" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold">Merci, c'est noté.</h2>
                <p className="text-sm text-muted-foreground">Nous vous tiendrons informé des nouveautés.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Catalogue et offres</p>
                <h2 id="popup-title" className="text-2xl font-extrabold leading-tight tracking-tight">
                  Recevez nos nouveautés et offres d'import
                </h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Portes, carrelage, sanitaires, déco : soyez prévenu des arrivages et des offres.
                </p>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="popup-email" className="sr-only">
                    Votre email
                  </label>
                  <input
                    ref={inputRef}
                    id="popup-email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    className="w-full rounded-full border border-border bg-background px-5 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/25"
                  />
                  {error ? (
                    <p role="alert" className="px-2 text-xs font-semibold text-primary">
                      {error}
                    </p>
                  ) : null}
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Je m'inscris
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
