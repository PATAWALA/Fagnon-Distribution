"use client";

/**
 * Adapté du composant « Multi Step Form » (PrequelUI Animate, MIT) trouvé via 21st.dev.
 * Traduit en français et aligné sur la charte Fagnon Distribution.
 */

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

function useHydratedReducedMotion() {
  const reduce = useReducedMotion() ?? false;
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return mounted ? reduce : false;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type MultiStepSelectOption = { value: string; label: string };
export type MultiStepChoiceOption = { value: string; label: string; description?: string };

type FieldBase = { id: string; label: string; required?: boolean; helper?: string };

export type MultiStepField =
  | (FieldBase & {
      type: "text" | "email" | "tel" | "textarea";
      placeholder?: string;
      autoComplete?: string;
    })
  | (FieldBase & { type: "select"; placeholder?: string; options: MultiStepSelectOption[] })
  | (FieldBase & { type: "choice"; options: MultiStepChoiceOption[] });

export type MultiStepStep = {
  id: string;
  title: string;
  description?: string;
  fields: MultiStepField[];
};

export type MultiStepFormProps = {
  steps: MultiStepStep[];
  title?: string;
  description?: string;
  nextLabel?: string;
  backLabel?: string;
  submitLabel?: string;
  successTitle?: string;
  successDescription?: string;
  className?: string;
  onComplete?: (values: Record<string, string>) => void;
  renderSuccess?: (values: Record<string, string>) => React.ReactNode;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldShell =
  "w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/25";

const labelClass = "flex items-center gap-1 text-[15px] font-semibold text-foreground";

export function MultiStepForm({
  steps,
  title,
  description,
  nextLabel = "Continuer",
  backLabel = "Retour",
  submitLabel = "Envoyer",
  successTitle = "Merci",
  successDescription = "Vos informations ont bien été enregistrées.",
  className,
  onComplete,
  renderSuccess,
}: MultiStepFormProps) {
  const reduce = useHydratedReducedMotion();
  const prefix = React.useId().replace(/[^a-zA-Z0-9-]/g, "");
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [done, setDone] = React.useState(false);
  const fieldRefs = React.useRef<Record<string, HTMLElement | null>>({});
  const successRef = React.useRef<HTMLDivElement>(null);
  const navigated = React.useRef(false);
  const step = steps[index];
  const isLast = index === steps.length - 1;

  const focusFirstField = (target: MultiStepStep | undefined) => {
    const firstField = target?.fields[0];
    if (!firstField) return;
    window.requestAnimationFrame(() => {
      fieldRefs.current[firstField.id]?.focus({ preventScroll: true });
    });
  };

  React.useEffect(() => {
    if (done) successRef.current?.focus({ preventScroll: true });
  }, [done]);

  if (steps.length === 0) return null;

  const validate = (current: MultiStepStep) => {
    const next: Record<string, string> = {};
    for (const field of current.fields) {
      const value = (values[field.id] ?? "").trim();
      if (field.required && value.length === 0) {
        next[field.id] = "Ce champ est obligatoire.";
        continue;
      }
      if (field.type === "email" && value.length > 0 && !EMAIL_PATTERN.test(value)) {
        next[field.id] = "Saisissez une adresse email valide.";
      }
      if (field.type === "tel" && value.length > 0 && value.replace(/\D/g, "").length < 8) {
        next[field.id] = "Saisissez un numéro valide.";
      }
    }
    return next;
  };

  const goTo = (nextIndex: number) => {
    const clamp = Math.max(0, Math.min(steps.length - 1, nextIndex));
    if (clamp === index) return;
    navigated.current = true;
    setDirection(clamp > index ? 1 : -1);
    setErrors({});
    setIndex(clamp);
  };

  const advance = () => {
    const current = steps[index];
    if (!current) return;
    const nextErrors = validate(current);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      fieldRefs.current[firstKey]?.focus({ preventScroll: true });
      return;
    }
    if (isLast) {
      onComplete?.(values);
      setDone(true);
      return;
    }
    goTo(index + 1);
  };

  const update = (id: string, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const reset = () => {
    setValues({});
    setErrors({});
    setIndex(0);
    setDirection(1);
    setDone(false);
    navigated.current = true;
    focusFirstField(steps[0]);
  };

  const progress = ((index + 1) / steps.length) * 100;

  if (done) {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className={cn(
          "flex w-full flex-col gap-6 rounded-[2rem] border bg-card p-6 text-card-foreground shadow-sm outline-none sm:p-8",
          className,
        )}
      >
        {renderSuccess ? (
          renderSuccess(values)
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <motion.span
              initial={reduce ? false : { scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 18 }}
              className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary"
            >
              <Check className="size-7" aria-hidden="true" />
            </motion.span>
            <h3 className="text-xl font-bold tracking-tight">{successTitle}</h3>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">{successDescription}</p>
          </div>
        )}
        <button
          type="button"
          onClick={reset}
          className="mx-auto inline-flex items-center gap-2 rounded-full border bg-background px-5 py-2.5 text-[15px] font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        advance();
      }}
      className={cn(
        "flex w-full flex-col gap-6 rounded-[2rem] border bg-card p-6 text-card-foreground shadow-sm sm:p-8",
        className,
      )}
    >
      <div className="flex flex-col gap-5">
        {(title || description) && (
          <div className="flex flex-col gap-1.5">
            {title ? <h3 className="text-xl font-bold tracking-tight">{title}</h3> : null}
            {description ? <p className="text-base leading-7 text-muted-foreground">{description}</p> : null}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-muted-foreground">
              Étape {index + 1} sur {steps.length}
            </span>
            <span className="tabular-nums text-muted-foreground">{Math.round(progress)} %</span>
          </div>
          <span
            role="progressbar"
            aria-label="Progression du formulaire"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={index + 1}
            className="block h-1.5 w-full overflow-hidden rounded-full bg-muted"
          >
            <motion.span
              className="block h-full rounded-full bg-primary"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 28 }}
            />
          </span>

          <ol className="flex items-center gap-2">
            {steps.map((s, i) => {
              const complete = i < index;
              const active = i === index;
              return (
                <li key={s.id} className="flex min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (i < index) goTo(i);
                    }}
                    disabled={i >= index}
                    aria-current={active ? "step" : undefined}
                    aria-label={`Étape ${i + 1} : ${s.title}`}
                    className={cn(
                      "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-1.5 py-1 text-left text-xs transition-colors",
                      i < index
                        ? "cursor-pointer text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        : "cursor-default",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-colors",
                        complete
                          ? "border-primary bg-primary text-primary-foreground"
                          : active
                            ? "border-primary text-primary"
                            : "border-border text-muted-foreground",
                      )}
                    >
                      {complete ? <Check className="size-3" aria-hidden="true" /> : i + 1}
                    </span>
                    <span className="hidden truncate sm:block">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Étape {index + 1} sur {steps.length} : {step?.title}
      </p>

      <AnimatePresence
        mode="wait"
        custom={direction}
        initial={false}
        onExitComplete={() => {
          if (navigated.current) focusFirstField(step);
        }}
      >
        {step ? (
          <motion.div
            key={step.id}
            initial={reduce ? false : { opacity: 0, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction > 0 ? -36 : 36 }}
            transition={{ duration: reduce ? 0 : 0.26, ease: EASE }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <h4 className="text-[15px] font-bold tracking-tight">{step.title}</h4>
              {step.description ? (
                <p className="text-sm leading-5 text-muted-foreground">{step.description}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-4">
              {step.fields.map((field) => {
                const value = values[field.id] ?? "";
                const error = errors[field.id];
                const describedBy = [
                  field.helper ? `${prefix}-${field.id}-help` : null,
                  error ? `${prefix}-${field.id}-error` : null,
                ]
                  .filter(Boolean)
                  .join(" ");

                const message = (
                  <>
                    {field.helper ? (
                      <p id={`${prefix}-${field.id}-help`} className="text-xs text-muted-foreground">
                        {field.helper}
                      </p>
                    ) : null}
                    {error ? (
                      <p id={`${prefix}-${field.id}-error`} role="alert" className="text-xs font-semibold text-primary">
                        {error}
                      </p>
                    ) : null}
                  </>
                );

                if (field.type === "choice") {
                  return (
                    <fieldset key={field.id} className="flex flex-col gap-2" aria-describedby={describedBy || undefined}>
                      <legend className={labelClass}>
                        {field.label}
                        {field.required ? (
                          <span className="text-primary" aria-hidden="true">
                            *
                          </span>
                        ) : null}
                      </legend>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {field.options.map((option, optionIndex) => {
                          const optionId = `${prefix}-${field.id}-${option.value}`;
                          const selected = value === option.value;
                          return (
                            <label
                              key={option.value}
                              htmlFor={optionId}
                              className={cn(
                                "flex cursor-pointer flex-col gap-0.5 rounded-2xl border p-3.5 text-sm transition-colors focus-within:ring-2 focus-within:ring-ring/40",
                                selected ? "border-primary bg-primary/5" : "border-border hover:bg-muted/60",
                              )}
                            >
                              <input
                                ref={(node) => {
                                  if (optionIndex === 0) fieldRefs.current[field.id] = node;
                                }}
                                id={optionId}
                                name={field.id}
                                type="radio"
                                value={option.value}
                                checked={selected}
                                onChange={() => update(field.id, option.value)}
                                className="sr-only"
                              />
                              <span className="flex items-center gap-2 font-semibold">
                                <span
                                  className={cn(
                                    "flex size-4 items-center justify-center rounded-full border",
                                    selected ? "border-primary" : "border-muted-foreground/50",
                                  )}
                                  aria-hidden="true"
                                >
                                  {selected ? <span className="size-2 rounded-full bg-primary" /> : null}
                                </span>
                                {option.label}
                              </span>
                              {option.description ? (
                                <span className="pl-6 text-xs leading-5 text-muted-foreground">{option.description}</span>
                              ) : null}
                            </label>
                          );
                        })}
                      </div>
                      {message}
                    </fieldset>
                  );
                }

                const common = {
                  id: `${prefix}-${field.id}`,
                  name: field.id,
                  value,
                  "aria-invalid": error ? (true as const) : undefined,
                  "aria-describedby": describedBy || undefined,
                };
                const shell = cn(fieldShell, error ? "border-primary/60" : "border-border");

                return (
                  <div key={field.id} className="flex flex-col gap-1.5">
                    <label htmlFor={common.id} className={labelClass}>
                      {field.label}
                      {field.required ? (
                        <span className="text-primary" aria-hidden="true">
                          *
                        </span>
                      ) : null}
                    </label>

                    {field.type === "select" ? (
                      <select
                        {...common}
                        ref={(n) => {
                          fieldRefs.current[field.id] = n;
                        }}
                        onChange={(e) => update(field.id, e.target.value)}
                        className={cn(shell, "cursor-pointer")}
                      >
                        <option value="" disabled>
                          {field.placeholder ?? "Choisir"}
                        </option>
                        {field.options.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        {...common}
                        ref={(n) => {
                          fieldRefs.current[field.id] = n;
                        }}
                        rows={4}
                        placeholder={field.placeholder}
                        onChange={(e) => update(field.id, e.target.value)}
                        className={cn(shell, "min-h-24 resize-y")}
                      />
                    ) : (
                      <input
                        {...common}
                        ref={(n) => {
                          fieldRefs.current[field.id] = n;
                        }}
                        type={field.type}
                        inputMode={field.type === "tel" ? "tel" : undefined}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        onChange={(e) => update(field.id, e.target.value)}
                        className={shell}
                      />
                    )}
                    {message}
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3 border-t pt-5">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {isLast ? submitLabel : nextLabel}
          {isLast ? <Check className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}

export default MultiStepForm;
