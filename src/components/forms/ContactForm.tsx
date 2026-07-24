"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

interface FieldDef {
  name: "name" | "email" | "company" | "message";
  label: string;
  type: "text" | "email" | "textarea";
  required: boolean;
  autoComplete?: string;
}

const FIELDS: FieldDef[] = [
  { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
  { name: "company", label: "Company", type: "text", required: false, autoComplete: "organization" },
  { name: "message", label: "What should the system do?", type: "textarea", required: true },
];

/**
 * Contact form.
 *
 * NO BACKEND IS WIRED YET. Submitting composes a mailto: draft to
 * support@corprosoft.com in the visitor's own mail client — their choice to
 * send it. Swap `submit` for a POST to a real endpoint (Resend, a route
 * handler, etc.) when one exists; the UI states are already in place.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldDef["name"], string>>>({});

  const validate = (data: FormData) => {
    const next: typeof errors = {};
    for (const f of FIELDS) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) next[f.name] = "This field is required.";
      else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v))
        next[f.name] = "That doesn't look like an email address.";
    }
    return next;
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Honeypot: bots fill every field; humans never see this one.
    if (String(data.get("website") ?? "").length > 0) return;

    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    const subject = encodeURIComponent(
      `Project inquiry — ${String(data.get("company") || data.get("name"))}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${
        data.get("company") || "—"
      }\n\n${data.get("message")}`
    );
    // Opens the visitor's own mail client with a pre-filled draft.
    window.location.href = `mailto:support@corprosoft.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {/* Honeypot — visually hidden, tab-skipped, ignored by screen readers */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
      />

      {FIELDS.map((field) => (
        <Field key={field.name} def={field} error={errors[field.name]} />
      ))}

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" magnetic className="w-full sm:w-auto">
          {status === "sending" ? "Opening your mail app…" : "Send inquiry"}
        </Button>
        <p className="text-xs text-subtle">
          Or email us directly —{" "}
          <a
            href="mailto:support@corprosoft.com"
            className="text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            support@corprosoft.com
          </a>
        </p>
      </div>

      <AnimatePresence>
        {status === "sent" && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_EXPO_OUT }}
            className="rounded-xl bg-success/10 px-4 py-3 text-sm text-success ring-1 ring-success/25"
            role="status"
          >
            A draft opened in your mail app — hit send there and we&apos;ll
            reply within one business day.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

/**
 * Input with a floating label: the label starts as the placeholder and
 * lifts to a caption on focus/fill (pure CSS via :placeholder-shown, so it
 * costs no JS). Errors render adjacent to the field, not in a summary.
 */
function Field({ def, error }: { def: FieldDef; error?: string }) {
  const id = `contact-${def.name}`;
  const shared = cn(
    "peer w-full rounded-xl border bg-wash/[0.03] px-4 pt-6 pb-2 text-sm text-ink",
    "placeholder-transparent transition-colors duration-200 outline-none",
    "focus:border-accent/60 focus:bg-wash/[0.05]",
    error ? "border-danger/50" : "border-line"
  );
  const labelCls = cn(
    "pointer-events-none absolute top-2 left-4 text-[11px] font-medium text-subtle transition-all duration-200",
    // While the placeholder is visible (field empty, unfocused) the label
    // sits where the value will be; it lifts on focus or content.
    "peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm",
    "peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-ink"
  );

  return (
    <div className="relative">
      {def.type === "textarea" ? (
        <textarea
          id={id}
          name={def.name}
          rows={5}
          required={def.required}
          placeholder={def.label}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(shared, "resize-y")}
        />
      ) : (
        <input
          id={id}
          name={def.name}
          type={def.type}
          required={def.required}
          placeholder={def.label}
          autoComplete={def.autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(shared, "min-h-[56px]")}
        />
      )}
      <label htmlFor={id} className={labelCls}>
        {def.label}
        {def.required && <span className="text-danger"> *</span>}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
