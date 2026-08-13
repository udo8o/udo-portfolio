"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/contact/actions";

const initialState: ContactFormState = { status: "idle" };

const fieldClass =
  "w-full border-0 border-b border-hairline bg-transparent py-3 font-sans text-gallery placeholder:text-wall-label/60 transition-colors";
const labelClass = "font-mono text-xs uppercase tracking-[0.14em] text-wall-label";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  if (state.status === "success") {
    return (
      <p className="font-display text-xl italic text-gallery">
        Thank you — that&rsquo;s on its way. A reply will follow directly.
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-8">
      {/* Honeypot — real visitors never see this field. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px]"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input id="name" name="name" type="text" required className={fieldClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" required className={fieldClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-none`}
        />
      </div>

      {state.status === "error" && (
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-ember-text">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="self-start font-mono text-xs uppercase tracking-[0.14em] text-gallery underline decoration-hairline underline-offset-8 transition-colors hover:text-ember-text disabled:text-wall-label"
      >
        {isPending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
