"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "No pudimos enviar tu mensaje. Intentá de nuevo.");
      }

      trackEvent("contact_submit");
      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "Ocurrió un error inesperado.");
    }
  }

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="rounded-brand border border-accent bg-accent/5 p-8 text-center"
      >
        <h3 className="text-xl font-bold">¡Mensaje enviado!</h3>
        <p className="mt-2 text-text/70">Te responderemos pronto.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Nombre completo
          <input
            name="name"
            type="text"
            required
            minLength={2}
            className="rounded-brand border border-text/20 bg-bg px-4 py-3 text-sm font-normal outline-none focus:border-accent"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Correo electrónico
          <input
            name="email"
            type="email"
            required
            className="rounded-brand border border-text/20 bg-bg px-4 py-3 text-sm font-normal outline-none focus:border-accent"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Teléfono
        <input
          name="phone"
          type="tel"
          required
          minLength={8}
          className="rounded-brand border border-text/20 bg-bg px-4 py-3 text-sm font-normal outline-none focus:border-accent"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold">
        Mensaje
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          className="rounded-brand border border-text/20 bg-bg px-4 py-3 text-sm font-normal outline-none focus:border-accent"
        />
      </label>

      <input name="honeypot" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {state === "error" && <p className="text-sm text-accent-link">{errorMessage}</p>}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-brand bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-surface transition-[background-color,transform] duration-300 ease-out active:scale-[0.98] hover:brightness-110 disabled:opacity-60"
      >
        {state === "submitting" ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
