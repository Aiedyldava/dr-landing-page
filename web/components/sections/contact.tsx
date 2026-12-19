"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CaretDown,
  Check,
  CopySimple,
  Envelope,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";
import { info, interests, type Interest } from "@/lib/content";

function DirectContact() {
  const {
    t: { contact },
    lang,
  } = useLanguage();
  const address = useRef<HTMLAnchorElement>(null);
  const [copy, setCopy] = useState<"idle" | "success" | "manual">("idle");
  useEffect(() => {
    if (copy === "idle") return;
    const timeout = setTimeout(() => setCopy("idle"), 3000);
    return () => clearTimeout(timeout);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopy("success");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setCopy("manual");
    }
  }

  return (
    <div className="direct">
      <div className="contact-link">
        <a ref={address} href={"mailto:" + info.email}>
          <Envelope size={24} />
          {info.email}
        </a>
        <button
          className="copy-email"
          type="button"
          aria-label={contact.copy}
          title={contact.copy}
          onClick={copyEmail}
        >
          {copy === "success" ? <Check size={18} weight="bold" /> : <CopySimple size={19} />}
        </button>
        <span role="status" className="copy-feedback">
          {copy === "success"
            ? contact.copied
            : copy === "manual"
              ? lang === "id"
                ? "Salin teks yang dipilih"
                : "Copy the selected text"
              : ""}
        </span>
      </div>
      <div className="contact-link">
        <a href={info.whatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={25} />
          <span className="sr-only">WhatsApp </span>
          {info.whatsapp}
          <ArrowUpRight size={17} weight="bold" />
        </a>
      </div>
      <address>
        <MapPin size={23} />
        <span>
          <strong>{contact.office}</strong>
          {info.address}
        </span>
      </address>
    </div>
  );
}

const required = ["name", "email", "message"] as const;
type Field = (typeof required)[number];

export function Contact({
  interest,
  onSelect,
}: {
  interest: Interest;
  onSelect: (value: Interest) => void;
}) {
  const {
    t: { contact: c },
    lang,
  } = useLanguage();
  const [drafted, setDrafted] = useState(false);
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [mistyped, setMistyped] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || "").trim();
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const errors = required.filter(
      (key) => !value(key) || (key === "email" && email.validity.typeMismatch),
    );
    setInvalid(errors);
    setMistyped(email.validity.typeMismatch);
    if (errors.length) {
      (form.elements.namedItem(errors[0]) as HTMLElement).focus();
      return;
    }

    const service = c.choices[interest];
    const subject = c.draft + " - " + service + " - " + (value("company") || value("name"));
    const body = [
      c.name + ": " + value("name"),
      c.email + ": " + value("email"),
      ...(value("company") ? [c.company + ": " + value("company")] : []),
      c.interest + ": " + service,
      "",
      value("message").replace(/\r?\n/g, "\r\n"),
    ].join("\r\n");
    setDrafted(true);
    window.location.href =
      "mailto:" +
      info.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  }

  function field(key: Field) {
    const error = invalid.includes(key);
    const attrs = {
      id: key,
      name: key,
      required: true,
      "aria-invalid": error,
      "aria-describedby": error ? key + "-error" : undefined,
      onInput: () => {
        if (error) setInvalid((prev) => prev.filter((item) => item !== key));
      },
    };
    return (
      <div className={"field field-" + key}>
        <label htmlFor={key}>{c[key]}</label>
        {key === "message" ? (
          <textarea {...attrs} placeholder={c.placeholder} rows={4} />
        ) : (
          <input {...attrs} autoComplete={key} type={key === "email" ? "email" : "text"} />
        )}
        {error && (
          <span className="form-error" id={key + "-error"} role="alert">
            {key === "email" && mistyped
              ? lang === "id"
                ? "Periksa format email."
                : "Check the email format."
              : c.invalid}
          </span>
        )}
      </div>
    );
  }

  return (
    <section id="kontak" className="band contact">
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <Heading label={c.label} title={c.title} />
          <p className="body-copy">{c.body}</p>
          <DirectContact />
        </div>
        <Reveal className="brief" delay={100}>
          <form
            action={"mailto:" + info.email}
            method="post"
            encType="text/plain"
            onSubmit={handleSubmit}
            noValidate
            onChange={() => setDrafted(false)}
          >
            {field("name")}
            {field("email")}
            <div className="field">
              <label htmlFor="company">
                {c.company} <span>({c.optional})</span>
              </label>
              <input id="company" name="company" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="interest">{c.interest}</label>
              <div className="select-shell">
                <select
                  name="interest"
                  id="interest"
                  value={interest}
                  onChange={(event) => onSelect(event.target.value as Interest)}
                >
                  {interests.map((value) => (
                    <option value={value} key={value}>
                      {c.choices[value]}
                    </option>
                  ))}
                </select>
                <CaretDown size={16} weight="bold" />
              </div>
            </div>
            {field("message")}
            <div className="send">
              <button type="submit" className="pill mint">
                {c.submit}
                <ArrowUpRight size={18} weight="bold" />
              </button>
              <p role="status">{drafted ? c.help : c.note}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
