"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { social } from "@/data/social";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn, whatsappHref } from "@/lib/utils";

type Field = "name" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;

export function Contact() {
  const { t } = useLocale();
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = (): Errors => {
    const e: Errors = {};
    if (values.name.trim().length < 2) e.name = t.contact.errors.name;
    if (!/^\+?[\d\s()-]{8,}$/.test(values.phone.trim())) e.phone = t.contact.errors.phone;
    if (values.message.trim().length < 5) e.message = t.contact.errors.message;
    return e;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    // Front-end only: simulate a request so the interaction feels real.
    window.setTimeout(() => setStatus("sent"), 900);
  };

  const reset = () => {
    setValues({ name: "", phone: "", message: "" });
    setErrors({});
    setStatus("idle");
  };

  const field = (name: Field) => ({
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    },
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="contact" className="relative z-10 bg-bg-2 text-ink">
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} body={t.contact.body} />
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-4">
            <Button href={whatsappHref(cafe.hotlineIntl)} external variant="outline" className="self-start">
              {t.contact.orWhatsApp}
            </Button>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.75rem] uppercase tracking-[0.16em] text-muted rtl:tracking-normal rtl:text-[0.85rem]">
              {social.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-amber">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative rounded-[1.5rem] border border-line bg-surface p-6 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                >
                  <motion.span
                    className="inline-flex size-16 items-center justify-center rounded-full bg-amber text-night"
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  >
                    <Check className="size-7" />
                  </motion.span>
                  <h3 className="mt-6 font-display text-[2.4rem] leading-none text-ink">{t.contact.successTitle}</h3>
                  <p className="mt-3 max-w-sm text-pretty text-muted">{t.contact.successBody}</p>
                  <button type="button" onClick={reset} className="link-underline mt-8 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink rtl:tracking-normal rtl:text-[0.9rem]">
                    {t.contact.another}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  className="flex flex-col gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <Input id="name" label={t.contact.name} error={errors.name} autoComplete="name" {...field("name")} />
                    <Input id="phone" label={t.contact.phone} error={errors.phone} type="tel" autoComplete="tel" dir="ltr" {...field("phone")} />
                  </div>
                  <Input id="message" label={t.contact.message} error={errors.message} textarea {...field("message")} />
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-[0.7rem] text-muted">{cafe.name.en} · Benha</p>
                    <Button type="submit" disabled={status === "sending"} icon={<Send className="size-4" />}>
                      {status === "sending" ? t.contact.sending : t.contact.send}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type InputProps = {
  id: string;
  label: string;
  error?: string;
  textarea?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  autoComplete?: string;
  dir?: "ltr" | "rtl";
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

function Input({ id, label, error, textarea, ...rest }: InputProps) {
  const base =
    "peer w-full rounded-xl border bg-transparent px-4 pb-3 pt-6 text-[1rem] text-ink outline-none transition-colors placeholder-transparent focus:border-amber";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={5} placeholder={label} className={cn(base, "resize-none", error ? "border-brick-2" : "border-line")} {...rest} />
      ) : (
        <input id={id} placeholder={label} className={cn(base, error ? "border-brick-2" : "border-line")} {...rest} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute start-4 top-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted transition-all peer-placeholder-shown:top-4.5 peer-placeholder-shown:text-[0.9rem] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[0.62rem] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-amber rtl:tracking-normal"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            className="mt-2 text-[0.75rem] text-brick-2"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
